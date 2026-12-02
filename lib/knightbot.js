'use strict';

const DEFAULT_BASE_URL = 'https://knightbotapi.stream';
const DEFAULT_TIMEOUT_MS = 20000;

function getConfig() {
  return {
    baseUrl: process.env.KNIGHTBOT_API_BASE || DEFAULT_BASE_URL,
    apiKey: process.env.KNIGHTBOT_API_KEY || ''
  };
}

async function requestAudio({ url, query } = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const { baseUrl, apiKey } = getConfig();
  if (!apiKey) throw new Error('KnightBot API key is not configured.');
  if (!url && !query) throw new Error('A song URL or query is required.');

  const params = new URLSearchParams({ apikey: apiKey });
  // The provider's URL path is reliable for both direct YouTube URLs and
  // URLs selected by the bot's existing YouTube search fallback.
  params.set('url', url || query);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/api/download/ytaudio?${params}`, {
      method: 'GET',
      headers: { accept: 'application/json' },
      signal: controller.signal
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.success !== true || !payload.result?.download) {
      const detail = payload.result?.error || payload.message || `HTTP ${response.status}`;
      throw new Error(`KnightBot audio request failed: ${detail}`);
    }
    return payload.result;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { requestAudio };
