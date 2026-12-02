'use strict';

const API_BASE = 'https://api.eliteprotech.site';

async function requestJson(path, params = {}, timeoutMs = 12000) {
  const url = new URL(`${API_BASE}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json' }
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.success === false || payload.status === false) {
      throw new Error(payload.error || payload.message || `EliteProTech request failed (${response.status})`);
    }
    return payload;
  } finally {
    clearTimeout(timer);
  }
}

async function chat(prompt) {
  const value = String(prompt || '').trim();
  if (!value) throw new Error('A prompt is required.');
  return requestJson('/ai/chatgpt', { prompt: value });
}

async function youtubeSearch(query) {
  const value = String(query || '').trim();
  if (!value) throw new Error('A YouTube search query is required.');
  return requestJson('/search/ytsearch', { q: value });
}

async function currencyList() {
  return requestJson('/search/currency?currencies=true');
}

async function convertCurrency(amount, from, to) {
  const numericAmount = String(amount || '').trim();
  const source = String(from || '').trim().toUpperCase();
  const target = String(to || '').trim().toUpperCase();
  if (!numericAmount || !source || !target) {
    throw new Error('Use amount, source currency, and target currency.');
  }
  if (!/^\d+(?:\.\d+)?$/.test(numericAmount) || Number(numericAmount) <= 0) {
    throw new Error('Amount must be a positive number.');
  }
  if (!/^[A-Z]{3}$/.test(source) || !/^[A-Z]{3}$/.test(target)) {
    throw new Error('Currency codes must be three letters, such as USD or ZAR.');
  }
  return requestJson('/search/currency', { amount: numericAmount, from: source, to: target });
}

async function lyrics(query) {
  const value = String(query || '').trim();
  if (!value) throw new Error('A song title or artist is required.');
  return requestJson('/search/lyrics', { query: value });
}

async function githubUser(username) {
  const value = String(username || '').trim().replace(/^@/, '');
  if (!value) throw new Error('A GitHub username is required.');
  return requestJson('/search/githubstalk', { user: value });
}

module.exports = {
  requestJson,
  chat,
  youtubeSearch,
  currencyList,
  convertCurrency,
  lyrics,
  githubUser
};
