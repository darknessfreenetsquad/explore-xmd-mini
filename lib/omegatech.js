'use strict';

const API_BASE = 'https://api.omegatech.app/api/tools';

async function requestJson(path, params = {}, timeoutMs = 10000) {
  const url = new URL(`${API_BASE}/${path}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json' }
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.success === false) {
      throw new Error(payload.error || `OmegaTech request failed (${response.status})`);
    }
    return payload;
  } finally {
    clearTimeout(timer);
  }
}

async function detectText(text) {
  const value = String(text || '').trim();
  if (!value) throw new Error('Text is required.');
  return requestJson('Nsfw-detect', { action: 'text', text: value });
}

async function megaupInfo(pageUrl) {
  const value = String(pageUrl || '').trim();
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('Provide a valid megaup.net URL.');
  }
  if (parsed.hostname !== 'megaup.net' && !parsed.hostname.endsWith('.megaup.net')) {
    throw new Error('Only megaup.net URLs are supported.');
  }
  return requestJson('MegaUp', { url: value });
}

module.exports = { detectText, megaupInfo };
