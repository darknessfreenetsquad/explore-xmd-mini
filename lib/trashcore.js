'use strict';

const BASE_URL = process.env.TRASHCORE_API_BASE || 'https://api.drextrash.online';
const DEFAULT_TIMEOUT_MS = 12000;

async function request(path, query = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value));
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${BASE_URL.replace(/\/$/, '')}${path}?${params}`, {
      headers: { accept: 'application/json' },
      signal: controller.signal
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.status === false) {
      throw new Error(payload.error || payload.message || `HTTP ${response.status}`);
    }
    return payload.result ?? payload;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  request,
  searchAnime: (q, limit = 5, page = 1) => request('/anime/search', { q, limit, page }),
  animeTrending: (limit = 5) => request('/anime/trending', { limit }),
  animeAiring: (date) => request('/anime/airing', date ? { date } : {}),
  youtubeSearch: (q, limit = 5) => request('/search/youtubev2', { q, limit }),
  lyrics: (q) => request('/lyrics', { q }),
  lyricsTrack: (artist, title) => request('/lyrics/track', { artist, title }),
  teamSearch: (q, limit = 5) => request('/sport/teamsearch', { q, limit }),
  playerSearch: (q, limit = 5) => request('/sport/playersearch', { q, limit }),
  venueSearch: (q, limit = 5) => request('/sport/venuesearch', { q, limit }),
  gameEvents: (q) => request('/sport/gameevents', { q }),
  liveScore: () => request('/livescore')
};
