'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TIMEOUT_MS = Number(process.env.API_AUDIT_TIMEOUT_MS || 9000);
const CONCURRENCY = Number(process.env.API_AUDIT_CONCURRENCY || 8);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && full.endsWith('.js')) out.push(full);
  }
  return out;
}

function inventoryHosts() {
  const hosts = new Map();
  const urlPattern = /https?:\/\/[^\s'"`\\)]+/g;
  for (const file of walk(ROOT)) {
    if (file.includes(`${path.sep}scripts${path.sep}`)) continue;
    const source = fs.readFileSync(file, 'utf8');
    for (const raw of source.match(urlPattern) || []) {
      let url;
      try { url = new URL(raw.replace(/[),;]+$/, '')); } catch { continue; }
      if (!/^https?:$/.test(url.protocol)) continue;
      const host = url.host;
      if (!hosts.has(host)) hosts.set(host, new Set());
      hosts.get(host).add(path.relative(ROOT, file));
    }
  }
  return [...hosts.entries()].map(([host, files]) => ({
    host,
    files: [...files].sort()
  })).sort((a, b) => a.host.localeCompare(b.host));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const started = Date.now();
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      ...options,
      signal: controller.signal
    });
    const contentType = response.headers.get('content-type') || '';
    const text = await response.text();
    let json = null;
    if (contentType.includes('json') || /^[\[{]/.test(text.trim())) {
      try { json = JSON.parse(text); } catch {}
    }
    return {
      status: response.status,
      ok: response.ok,
      ms: Date.now() - started,
      contentType,
      bytes: Buffer.byteLength(text),
      jsonShape: json === null ? null : Array.isArray(json) ? 'array' : typeof json,
      keys: json && typeof json === 'object' && !Array.isArray(json) ? Object.keys(json).slice(0, 12) : [],
      success: json?.success,
      statusField: json?.status,
      error: json?.error || json?.message || json?.msg || null
    };
  } catch (error) {
    return {
      status: null,
      ok: false,
      ms: Date.now() - started,
      error: error.name === 'AbortError' ? `TIMEOUT after ${timeoutMs}ms` : error.message
    };
  } finally {
    clearTimeout(timer);
  }
}

const targeted = [
  { id: 'omegatech-nsfw-valid', provider: 'OmegaTech', command: 'nsfwcheck', url: 'https://api.omegatech.app/api/tools/Nsfw-detect?action=text&text=hello%20world' },
  { id: 'omegatech-nsfw-missing-text', provider: 'OmegaTech', command: 'nsfwcheck', url: 'https://api.omegatech.app/api/tools/Nsfw-detect?action=text' },
  { id: 'omegatech-megaup-valid', provider: 'OmegaTech', command: 'megaupinfo', url: 'https://api.omegatech.app/api/tools/MegaUp?url=https%3A%2F%2Fmegaup.net%2Fc1a3cd6206bb6d9749029dde581ed88d%2FLa.Odisea.2026.720p-Dual-Lat.mkv' },
  { id: 'omegatech-megaup-invalid', provider: 'OmegaTech', command: 'megaupinfo', url: 'https://api.omegatech.app/api/tools/MegaUp?url=https%3A%2F%2Fexample.com%2Fbad' },
  { id: 'elite-ai-valid', provider: 'EliteProTech', command: 'epai', url: 'https://api.eliteprotech.site/ai/chatgpt?prompt=Say%20hello%20briefly' },
  { id: 'elite-ai-missing', provider: 'EliteProTech', command: 'epai', url: 'https://api.eliteprotech.site/ai/chatgpt' },
  { id: 'elite-ytsearch-valid', provider: 'EliteProTech', command: 'epytsearch', url: 'https://api.eliteprotech.site/search/ytsearch?q=Daft%20Punk%20Get%20Lucky' },
  { id: 'elite-currency-valid', provider: 'EliteProTech', command: 'epcurrency', url: 'https://api.eliteprotech.site/search/currency?amount=100&from=USD&to=ZAR' },
  { id: 'elite-lyrics-valid', provider: 'EliteProTech', command: 'eplyrics', url: 'https://api.eliteprotech.site/search/lyrics?query=Imagine%20Dragons%20Believer' },
  { id: 'elite-github-valid', provider: 'EliteProTech', command: 'epgithub', url: 'https://api.eliteprotech.site/search/githubstalk?user=octocat' },
  { id: 'trash-anime-valid', provider: 'TRASHCORE', command: 'searchanime', url: 'https://api.drextrash.online/anime/search?q=naruto&limit=2&page=1' },
  { id: 'trash-youtube-search-valid', provider: 'TRASHCORE', command: 'epytsearch', url: 'https://api.drextrash.online/search/youtubev2?q=Daft%20Punk&limit=2' },
  { id: 'trash-yta-download', provider: 'TRASHCORE', command: 'yta', url: 'https://api.drextrash.online/downloader/yta?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DdQw4w9WgXcQ' },
  { id: 'trash-yta-download-q', provider: 'TRASHCORE', command: 'yta', url: 'https://api.drextrash.online/downloader/yta?q=Rick%20Astley%20Never%20Gonna%20Give%20You%20Up' },
  { id: 'trash-lyrics-valid', provider: 'TRASHCORE', command: 'eplyrics', url: 'https://api.drextrash.online/lyrics?q=Believer%20Imagine%20Dragons' },
  { id: 'trash-sports-valid', provider: 'TRASHCORE', command: 'teamsearch', url: 'https://api.drextrash.online/sport/teamsearch?q=Arsenal&limit=2' },
  { id: 'mangadex-valid', provider: 'MangaDex', command: 'searchchapter', url: 'https://api.mangadex.org/manga?title=One%20Piece&limit=1&availableTranslatedLanguage%5B%5D=en' },
  { id: 'trace-moe-missing-image', provider: 'trace.moe', command: 'traceanime', url: 'https://api.trace.moe/search' },
  { id: 'some-random-animequote', provider: 'Some Random API', command: 'animequote', url: 'https://some-random-api.com/animu/quote' },
  { id: 'weeb-waifu', provider: 'Weeb API', command: 'waifu', url: 'https://weeb-api.vercel.app/waifu' },
  { id: 'waifu-pics', provider: 'waifu.pics', command: 'waifu', url: 'https://api.waifu.pics/sfw/waifu' },
  { id: 'siputzx-play-missing', provider: 'Siputzx', command: 'play', url: 'https://api.siputzx.my.id/api/d/ytmp3' },
  { id: 'bk9-search-soundcloud', provider: 'BK9', command: 'searchsoundcloud', url: 'https://bk9.fun/search/soundcloud?q=Daft%20Punk' },
  { id: 'vreden-mediafire-missing', provider: 'Vreden', command: 'mediafire', url: 'https://api.vreden.my.id/api/mediafiredl' },
  { id: 'btch-googleimage', provider: 'BTCH', command: 'gimage', url: 'https://btch.us.kg/googleimage?query=cat' },
  { id: 'neastooid-spotify-missing', provider: 'Neastooid', command: 'spotify', url: 'https://api.neastooid.xyz/api/downloader/spotifydl' },
  { id: 'popcat-itunes', provider: 'Popcat', command: 'itunes', url: 'https://api.popcat.xyz/itunes?q=Daft%20Punk' },
  { id: 'github-user', provider: 'GitHub', command: 'github', url: 'https://api.github.com/users/octocat', headers: { 'user-agent': 'EXPLORE-MINI-api-audit' } },
  { id: 'urban-define', provider: 'Urban Dictionary', command: 'define', url: 'https://api.urbandictionary.com/v0/define?term=hello' },
  { id: 'bible-api', provider: 'Bible API', command: 'bible', url: 'https://bible-api.com/john%203:16' },
  { id: 'quran-api-list', provider: 'Quran API', command: 'quran', url: 'https://quran-endpoint.vercel.app/quran' },
  { id: 'quran-api-surah', provider: 'Quran API', command: 'quran', url: 'https://quran-endpoint.vercel.app/quran/1' },
  { id: 'dikaardnt-apk-search', provider: 'Dikaardnt', command: 'apksearch', url: 'https://dikaardnt.com/api/search/apk?q=whatsapp' },
  { id: 'nekos-fact', provider: 'Nekos Life', command: 'fact', url: 'https://nekos.life/api/v2/fact' },
  { id: 'bk9-ytmp3-valid', provider: 'BK9', command: 'yta/play2 fallback', url: 'https://bk9.fun/download/ytmp3?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DdQw4w9WgXcQ' },
  { id: 'siputzx-ytmp3-valid', provider: 'Siputzx', command: 'play', url: 'https://api.siputzx.my.id/api/d/ytmp3?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DdQw4w9WgXcQ' },
  { id: 'neastooid-spotify-valid', provider: 'Neastooid', command: 'spotify', url: 'https://api.neastooid.xyz/api/downloader/spotifydl?url=https%3A%2F%2Fopen.spotify.com%2Ftrack%2F4uLU6hMCjMI75M1A2tKUQC' },
  { id: 'waifu-pics-invalid', provider: 'waifu.pics', command: 'stick', url: 'https://api.waifu.pics/sfw/not-a-real-endpoint' }
];

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (true) {
      const index = cursor++;
      if (index >= items.length) return;
      results[index] = await fn(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

(async () => {
  const targetedResults = await mapLimit(targeted, CONCURRENCY, async item => ({
    ...item,
    result: await fetchWithTimeout(item.url, { headers: item.headers || { accept: 'application/json' } })
  }));

  const hosts = inventoryHosts();
  const hostResults = await mapLimit(hosts, CONCURRENCY, async item => {
    const probeUrl = `https://${item.host}/`;
    return { ...item, result: await fetchWithTimeout(probeUrl, { headers: { accept: 'application/json,text/html' } }, Math.min(TIMEOUT_MS, 7000)) };
  });

  const output = {
    generatedAt: new Date().toISOString(),
    timeoutMs: TIMEOUT_MS,
    concurrency: CONCURRENCY,
    targeted: targetedResults,
    hosts: hostResults
  };
  const outPath = process.env.API_AUDIT_OUTPUT || path.join(ROOT, 'api-audit-results.json');
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2) + '\n');
  console.log(`Wrote ${targetedResults.length} targeted tests and ${hostResults.length} host probes to ${outPath}`);
})();
