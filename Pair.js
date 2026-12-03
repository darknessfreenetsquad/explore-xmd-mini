'use strict';

/*
 * 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 · 𝙑𝟭 | Pairing server + animated dashboard
 * Install: npm install express @whiskeysockets/baileys pino
 * Run: node Pair.js
 * Node.js 20+ recommended. Optional: PORT, SESSION_DIR, PAIR_API_KEY
 */

const express = require('express');
const pino = require('pino');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const SESSION_DIR = process.env.SESSION_DIR || path.join(__dirname, 'session');
const PAIR_API_KEY = process.env.PAIR_API_KEY || '';
const logger = pino({ level: process.env.LOG_LEVEL || 'silent' });

app.disable('x-powered-by');
app.use(express.json({ limit: '2kb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});

const state = { connected: false, connecting: false, pairing: false, phone: '', code: '', lastError: '' };
let sock = null;
let baileys = null;
let reconnectTimer = null;
let startPromise = null;
let pairingInProgress = false;
const attempts = new Map();

function updateState(values) { Object.assign(state, values); }
function cleanPhone(value) { return String(value || '').replace(/[\s()+-]/g, ''); }

function withTimeout(promise, timeoutMs, message) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(message)), timeoutMs);
    })
  ]).finally(() => clearTimeout(timer));
}

function checkPairAuth(req, res, next) {
  if (PAIR_API_KEY && req.get('x-pair-key') !== PAIR_API_KEY) {
    return res.status(401).json({ success: false, message: 'Invalid pairing key.' });
  }
  next();
}

function rateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || 'unknown';
  const recent = (attempts.get(key) || []).filter(t => now - t < 600000);
  if (recent.length >= 5) return res.status(429).json({ success: false, message: 'Too many attempts. Wait 10 minutes.' });
  recent.push(now);
  attempts.set(key, recent);
  next();
}

async function startWhatsApp() {
  if (state.connected && sock) return;
  if (startPromise) return startPromise;
  startPromise = startWhatsAppInternal();
  try { return await startPromise; }
  finally { startPromise = null; }
}

async function startWhatsAppInternal() {
  if (state.connecting || state.connected) return;
  updateState({ connecting: true, lastError: '' });
  try {
    baileys = baileys || await import('@whiskeysockets/baileys');
    const makeWASocket = baileys.default || baileys.makeWASocket;
    if (typeof makeWASocket !== 'function') throw new Error('Baileys socket export not found. Check the installed version.');

    const { state: authState, saveCreds } = await baileys.useMultiFileAuthState(SESSION_DIR);
    let version;
    try { version = (await withTimeout(baileys.fetchLatestBaileysVersion(), 10000, 'WhatsApp version lookup timed out.')).version; }
    catch (err) { logger.warn({ err }, 'Could not fetch latest WhatsApp version.'); }

    const currentSock = makeWASocket({
      ...(version ? { version } : {}),
      auth: authState,
      logger,
      printQRInTerminal: false,
      browser: baileys.Browsers ? baileys.Browsers.ubuntu('Chrome') : ['EXPLORE MD', 'Chrome', '1.0.0'],
      markOnlineOnConnect: false,
      syncFullHistory: false
    });
    sock = currentSock;

    currentSock.ev.on('creds.update', saveCreds);
    currentSock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
      if (sock !== currentSock) return;
      if (connection === 'connecting') updateState({ connecting: true, connected: false });
      if (connection === 'open') {
        updateState({ connected: true, connecting: false, pairing: false, code: '', lastError: '' });
        pairingInProgress = false;
        console.log('[EXPLORE MD] WhatsApp connected.');
      }
      if (connection === 'close') {
        if (sock === currentSock) sock = null;
        updateState({ connected: false, connecting: false, pairing: false });
        pairingInProgress = false;
        const loggedOut = lastDisconnect?.error?.output?.statusCode === baileys.DisconnectReason?.loggedOut;
        if (loggedOut) {
          updateState({ lastError: 'WhatsApp session ended. Request a fresh pairing code to link again.' });
          console.error('[EXPLORE MD] Session logged out.');
          return;
        }
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(() => startWhatsApp().catch(err => {
          updateState({ connecting: false, lastError: err.message });
          console.error('[EXPLORE MD] Reconnect failed:', err.message);
        }), 3000);
      }
    });
    updateState({ connecting: false });
  } catch (err) {
    updateState({ connecting: false, lastError: err.message || 'Unable to start Baileys.' });
    console.error('[EXPLORE MD] Startup error:', err);
    throw err;
  }
}

app.get('/manus-routes.json', (req, res) => res.type('application/json').sendFile(path.join(__dirname, 'public', 'manus-routes.json')));
app.get('/health', (req, res) => res.json({ ok: true, service: 'EXPLORE MD', connected: state.connected }));
app.get('/api/status', (req, res) => res.json({
  connected: state.connected, connecting: state.connecting, pairing: state.pairing,
  phone: state.phone ? state.phone.slice(0, 3) + '••••' + state.phone.slice(-3) : '',
  lastError: state.lastError
}));

app.post('/api/pair', checkPairAuth, rateLimit, async (req, res) => {
  const phone = cleanPhone(req.body?.phone);
  if (!/^\d{8,15}$/.test(phone)) {
    return res.status(400).json({ success: false, message: 'Enter country code and number using digits only. Example: 27821234567' });
  }
  if (state.connected) return res.status(409).json({ success: false, message: 'WhatsApp is already connected.' });
  if (pairingInProgress) return res.status(409).json({ success: false, message: 'A pairing request is already running.' });

  pairingInProgress = true;
  updateState({ pairing: true, phone, code: '', lastError: '' });
  try {
    if (!sock) await withTimeout(startWhatsApp(), 20000, 'WhatsApp startup timed out. Please try again.');
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (!sock || typeof sock.requestPairingCode !== 'function') throw new Error('Pairing-code support is unavailable in this Baileys build.');
    const rawCode = await withTimeout(sock.requestPairingCode(phone), 25000, 'Pairing code request timed out. Please try again.');
    const code = String(rawCode || '');
    updateState({ code: code.match(/.{1,4}/g)?.join('-') || code, pairing: false });
    pairingInProgress = false;
    return res.json({
      success: true, code: state.code,
      message: 'On WhatsApp: Linked Devices → Link a Device → Link with phone number instead.'
    });
  } catch (err) {
    pairingInProgress = false;
    updateState({ pairing: false, connecting: false, lastError: err.message || 'Pairing failed.' });
    console.error('[EXPLORE MD] Pairing error:', err);
    return res.status(500).json({ success: false, message: state.lastError });
  }
});

const dashboard = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#050b12"><title>𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 · 𝙑𝟭 | Pairing</title>
<style>
:root{--bg:#050b12;--panel:rgba(10,24,34,.86);--line:rgba(0,245,190,.22);--cyan:#00f5c3;--muted:#8aa6b3;--white:#eafffb}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#10303b 0%,#07131d 45%,#03070d 100%);color:var(--white);font-family:Inter,system-ui,Arial,sans-serif;overflow-x:hidden}
#matrix{position:fixed;inset:0;width:100%;height:100%;opacity:.17;pointer-events:none}.scan{position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 3px,rgba(0,255,200,.025) 4px)}
.wrap{position:relative;width:min(960px,92%);margin:auto;padding:28px 0 40px}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:42px;gap:12px}
.brand{font-size:13px;letter-spacing:3px;color:var(--cyan);font-weight:900}.nav-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}.home-btn{display:inline-flex;align-items:center;justify-content:center;padding:9px 13px;border:1px solid rgba(0,245,195,.42);border-radius:30px;color:var(--cyan);text-decoration:none;font-size:10px;font-weight:900;letter-spacing:1px;background:rgba(0,245,195,.07);transition:.2s}.home-btn:hover{background:rgba(0,245,195,.16);box-shadow:0 0 18px rgba(0,245,195,.18);transform:translateY(-1px)}.live{font-size:10px;letter-spacing:1px;color:#9db8c2;border:1px solid var(--line);border-radius:30px;padding:9px 12px}.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--cyan);box-shadow:0 0 12px var(--cyan);margin-right:7px;animation:pulse 1.8s infinite}
.hero{text-align:center;margin-bottom:28px}.orb{width:78px;height:78px;margin:0 auto 20px;border:1px solid rgba(0,245,195,.5);border-radius:24px;display:grid;place-items:center;transform:rotate(45deg);box-shadow:0 0 35px rgba(0,245,195,.14),inset 0 0 25px rgba(0,245,195,.08);animation:float 6s ease-in-out infinite}.orb span{transform:rotate(-45deg);font-size:30px;color:var(--cyan);text-shadow:0 0 18px var(--cyan)}
h1{font-size:clamp(28px,6vw,54px);letter-spacing:clamp(2px,1vw,8px);margin:0;font-weight:900}h1 b{color:var(--cyan);text-shadow:0 0 25px rgba(0,245,195,.42)}.sub{color:var(--muted);font-size:12px;letter-spacing:2px;margin-top:12px}
.grid{display:grid;grid-template-columns:1.2fr .8fr;gap:16px;margin-top:30px}.panel{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:24px;backdrop-filter:blur(12px);box-shadow:0 15px 55px #0005;position:relative;overflow:hidden}.panel:before{content:"";position:absolute;top:0;left:-70%;width:55%;height:1px;background:linear-gradient(90deg,transparent,var(--cyan),transparent);animation:beam 7s linear infinite}
h2{font-size:12px;letter-spacing:2px;color:var(--cyan);margin:0 0 20px}.hint{font-size:12px;line-height:1.7;color:var(--muted);margin:-8px 0 18px}
label{display:block;font-size:11px;color:#9eb8c1;letter-spacing:1px;margin-bottom:9px}input{width:100%;padding:15px 14px;border-radius:10px;border:1px solid rgba(0,245,195,.25);background:#06121b;color:#fff;font-size:16px;outline:none}input:focus{border-color:var(--cyan);box-shadow:0 0 0 3px #00f5c314}
button{width:100%;border:0;border-radius:10px;padding:15px;margin-top:13px;background:linear-gradient(100deg,#00cfa7,#1baeea);color:#00130f;font-weight:900;letter-spacing:1px;cursor:pointer;transition:.2s}button:hover{transform:translateY(-2px);filter:brightness(1.1)}button:disabled{opacity:.55;cursor:wait;transform:none}
#result{display:none;margin-top:16px;padding:14px;border:1px dashed #00f5c366;border-radius:12px;text-align:center;background:#00f5c30b}#code{font-size:26px;letter-spacing:5px;color:var(--cyan);font-weight:900;margin:9px 0}#message{font-size:12px;line-height:1.6;color:var(--muted)}#copyCodeBtn{width:auto;min-width:140px;margin-top:10px;padding:11px 18px}
.statusrow{display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid #ffffff0d;font-size:12px}.statusrow:last-child{border:0}.value{color:var(--cyan);text-align:right}.steps{padding-left:18px;color:var(--muted);font-size:12px;line-height:2}.steps li::marker{color:var(--cyan)}.foot{text-align:center;color:#56717c;font-size:10px;letter-spacing:2px;margin-top:26px}
.manus-cta{display:inline-block;margin-top:14px;padding:10px 16px;border:1px solid var(--line);border-radius:999px;color:var(--cyan);text-decoration:none;font-size:10px;letter-spacing:1px;transition:.2s}.manus-cta:hover{background:#00f5c315;box-shadow:0 0 14px #00f5c333}
@keyframes pulse{50%{opacity:.35;box-shadow:0 0 2px var(--cyan)}}@keyframes float{50%{transform:translateY(-8px) rotate(55deg)}}@keyframes beam{to{left:130%}}
@media(max-width:700px){.grid{grid-template-columns:1fr}.wrap{padding-top:20px}.top{margin-bottom:34px}.panel{padding:20px}}
</style></head><body><canvas id="matrix"></canvas><div class="scan"></div>
<main class="wrap"><header class="top"><div class="brand">𝙀𝙓𝙋𝙇𝙊𝙍𝙀 // 𝙈𝘿 · 𝙑𝟭</div><nav class="nav-actions"><a class="home-btn" href="https://reddragonrsa.com" aria-label="Return to the RedDragon home dashboard">⌂ HOME · OTHER BOT</a><div class="live"><i class="dot"></i>SYSTEM ONLINE</div></nav></header>
<section class="hero"><div class="orb"><span>⌘</span></div><h1>𝙀𝙓𝙋𝙇𝙊𝙍𝙀 <b>𝙈𝘿</b></h1><p class="sub">WHATSAPP PAIRING TERMINAL</p></section>
<section class="grid"><div class="panel"><h2>// INITIALIZE CONNECTION</h2>
<p class="hint">Enter your WhatsApp number with country code. Digits only, for example 27821234567.</p>
<form id="pairForm"><label for="phone">WHATSAPP NUMBER</label><input id="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="27XXXXXXXXX" minlength="8" maxlength="15" required><label for="pairKey" style="margin-top:14px">PAIRING API KEY <span style="color:#56717c">(only if configured)</span></label><input id="pairKey" type="password" autocomplete="off" placeholder="Leave blank when disabled"><button id="pairBtn" type="submit">GENERATE PAIRING CODE</button></form>
<div id="result" role="status" aria-live="polite"><div class="hint">YOUR LINKING CODE</div><div id="code"></div><button id="copyCodeBtn" type="button">COPY CODE</button><div id="message"></div></div><p id="error" class="hint" role="status" style="margin:14px 0 0"></p></div>
<aside class="panel"><h2>// CONNECTION STATUS</h2>
<div class="statusrow"><span>WHATSAPP</span><span class="value" id="connection">CHECKING...</span></div><div class="statusrow"><span>PAIRING SERVICE</span><span class="value">READY</span></div><div class="statusrow"><span>ENGINE</span><span class="value">BAILEYS</span></div>
<h2 style="margin-top:25px">// HOW TO LINK</h2><ol class="steps"><li>Enter your full number above.</li><li>Tap Generate Pairing Code.</li><li>Open WhatsApp on your phone.</li><li>Linked Devices → Link a Device.</li><li>Choose Link with phone number instead.</li><li>Enter the code shown here.</li></ol></aside></section>
<footer class="foot">© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎 · 𝙎𝙀𝘾𝙐𝙍𝙀 𝙎𝙀𝙎𝙎𝙄𝙊𝙉 𝙄𝙉𝙄𝙏𝙄𝘼𝙇𝙄𝙕𝘼𝙏𝙄𝙊𝙉<br><a class="manus-cta" href="https://manus.im/invitation/SNIPE6ZD5KLP?utm_source=invitation&amp;utm_medium=social&amp;utm_campaign=system_share" target="_blank" rel="noopener noreferrer">Made with Manus</a></footer></main>
<script>
const form = document.getElementById('pairForm');
const btn = document.getElementById('pairBtn');
const result = document.getElementById('result');
const errorBox = document.getElementById('error');
const codeEl = document.getElementById('code');
const copyBtn = document.getElementById('copyCodeBtn');
let statusInFlight = false;

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    const data = await response.json();
    return { response, data };
  } finally {
    clearTimeout(timer);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  btn.disabled = true;
  btn.textContent = 'REQUESTING CODE...';
  errorBox.textContent = '';
  result.style.display = 'none';
  try {
    const { response, data } = await fetchJsonWithTimeout('/api/pair', {
      method: 'POST',
      headers: (() => { const headers = { 'Content-Type': 'application/json' }; const pairKey = document.getElementById('pairKey').value.trim(); if (pairKey) headers['x-pair-key'] = pairKey; return headers; })(),
      body: JSON.stringify({ phone: document.getElementById('phone').value })
    }, 50000);
    if (!response.ok || !data.success) throw new Error(data.message || 'Pairing request failed.');
    codeEl.textContent = data.code;
    copyBtn.textContent = 'COPY CODE';
    document.getElementById('message').textContent = data.message;
    result.style.display = 'block';
  } catch (err) {
    errorBox.textContent = err.name === 'AbortError'
      ? 'Pairing request timed out. Check connection status and try again.'
      : (err.message || 'Pairing request failed. Please try again.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'GENERATE PAIRING CODE';
  }
});

copyBtn.addEventListener('click', async () => {
  const code = codeEl.textContent.trim();
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
    copyBtn.textContent = 'COPIED';
  } catch (_) {
    const field = document.createElement('textarea');
    field.value = code;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    copyBtn.textContent = copied ? 'COPIED' : 'COPY FAILED';
  }
  setTimeout(() => { copyBtn.textContent = 'COPY CODE'; }, 2000);
});

async function refreshStatus() {
  if (statusInFlight) return;
  statusInFlight = true;
  const connection = document.getElementById('connection');
  try {
    const { data } = await fetchJsonWithTimeout('/api/status', {}, 6000);
    connection.textContent = data.connected ? 'CONNECTED' : data.connecting ? 'CONNECTING' : 'WAITING';
    connection.style.color = data.connected ? '#00f5c3' : '#f0bd63';
    if (data.lastError && !errorBox.textContent) errorBox.textContent = data.lastError;
  } catch (_) {
    connection.textContent = 'OFFLINE';
  } finally {
    statusInFlight = false;
  }
}

refreshStatus();
setInterval(refreshStatus, 5000);

const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
let w, h, drops;
const chars = '01アイウエオカキクケコ<>[]{}#$%';
function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  drops = Array(Math.floor(w / 18)).fill(1);
}
window.addEventListener('resize', resize);
resize();
function draw() {
  ctx.fillStyle = 'rgba(3,8,14,.075)';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#00dcb0';
  ctx.font = '12px monospace';
  for (let i = 0; i < drops.length; i++) {
    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 18, drops[i] * 18);
    if (drops[i] * 18 > h && Math.random() > .975) drops[i] = 0;
    drops[i]++;
  }
}
setInterval(draw, 75);
</script></body></html>`;

app.get(['/', '/pair'], (req, res) => res.type('html').send(dashboard));
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found.' }));

app.listen(PORT, '0.0.0.0', () => {
  console.log('[EXPLORE MD] Dashboard listening on port ' + PORT);
  fs.mkdirSync(SESSION_DIR, { recursive: true });
  startWhatsApp().catch(err => console.error('[EXPLORE MD] WhatsApp startup issue:', err.message));
});

function shutdown() {
  clearTimeout(reconnectTimer);
  try { sock?.end?.(new Error('Server shutting down')); } catch (_) {}
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
