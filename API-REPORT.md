# API integration report

## Successfully tested and integrated

- **OmegaTech NSFW Detect**: tested with clean text and profanity; both responses were correct. Integrated as `nsfwcheck` with aliases `moderate` and `textcheck`.
- **OmegaTech MegaUp metadata**: tested with a valid `megaup.net` URL and an invalid URL; validation and error responses worked. Integrated as `megaupinfo` with alias `megainfo`. It returns metadata only and does not download media.

Both commands use a short timeout and catch errors so an unavailable optional API cannot stop EXPLORE-MINI from starting.

## EliteProTech endpoints tested and integrated

The public dashboard and endpoint catalog were inspected at `https://api.eliteprotech.site/dashboard` and `https://api.eliteprotech.site/endpoint`. The following endpoints returned successful live JSON responses with valid inputs:

- `GET /ai/chatgpt?prompt=...` → `.epai` and `.eliteai`
- `GET /search/ytsearch?q=...` → `.epytsearch` and `.ytfind`
- `GET /search/currency?currencies=true` → `.epcurrency list`
- `GET /search/currency?amount=100&from=USD&to=ZAR` → `.epcurrency` and `.convertcurrency`
- `GET /search/lyrics?query=...` → `.eplyrics` and `.lyricsapi`
- `GET /search/githubstalk?user=octocat` → `.epgithub` and `.githubinfo`

Each integrated wrapper was also checked for missing parameters, invalid values, a simulated provider error, and an abort timeout. The wrappers use a 12-second timeout and are loaded without network requests, so these optional endpoints cannot block bot startup.

## Tested and rejected

- The MegaUp `downloadUrl` was tested with a HEAD request and returned HTTP 403 with a Cloudflare challenge. Automatic MegaUp downloading was rejected and is not integrated.
- AllNeedTools was not called or integrated. It remains a developer-only resource as requested.
- EliteProTech `GET /search/countries?q=South%20Africa` returned HTTP 500 (`listData.find is not a function`) during a valid-input test. It was rejected and is not integrated.
- EliteProTech download, NSFW, image, email/temp-mail, and other unselected endpoints were not integrated because they were outside this focused shortlist and were not claimed as tested.

## New commands

```text
.nsfwcheck <text>
.moderate <text>
.textcheck <text>
.megaupinfo <megaup.net URL>
.megainfo <megaup.net URL>
.epai <prompt>
.eliteai <prompt>
.epytsearch <query>
.ytfind <query>
.epcurrency <amount> <from> <to>
.convertcurrency <amount> <from> <to>
.eplyrics <song or artist>
.lyricsapi <song or artist>
.epgithub <username>
.githubinfo <username>
.eliteapimenu
```

## KnightBot music API (latest audit)

Tested against the official documentation at [KnightBot API](https://knightbotapi.stream/) and [KnightBot API docs](https://knightbotapi.stream/docs).

- `GET /api/download/ytaudio?apikey=knight&url=<YouTube URL>` returned HTTP 200 with `success: true`, title, thumbnail, `format: "128kbps"`, and a hosted MP3 URL.
- A ranged request to the returned MP3 URL returned HTTP 206 with `Content-Type: audio/mpeg` and a valid `Content-Range`; the measured file size was 3,744,645 bytes.
- Measured provider latency was approximately 14–16 seconds. The local wrapper uses a 20-second timeout.
- Missing API key returned HTTP 401. Missing URL returned HTTP 400. Invalid or unsupported URLs returned provider HTTP 500 JSON errors.
- Header authentication using `X-API-Key: knight` worked.
- Query-only music search caused a provider-side HTTP 500 `Header overflow`, so the integration resolves song names with the existing YouTube search utility and sends the selected YouTube URL to KnightBot.
- The integration is optional. It requires `KNIGHTBOT_API_KEY`; if unset or unavailable, the existing BK9 path remains available. It passes a remote audio URL to WhatsApp and does not create local temporary files.

## Baileys 7.0.0 compatibility (latest audit)

The repository currently resolves `@whiskeysockets/baileys` to 7.0.0 through an unpinned `latest` dependency. The project is CommonJS and runs on Node.js 22.23.4, while the installed package declares Node.js >=20.

The official [Baileys v7 migration guide](https://baileys.wiki/migration/v7) documents ESM-only packaging, identifier changes involving LID/PN mappings, removal of ACK behavior, and slimmer protobuf helpers. A CommonJS load succeeds in the current Node runtime, and the required socket/auth exports used by this project are present. However, `makeInMemoryStore` is absent.

The actual startup smoke test fails at initialization with `TypeError: makeInMemoryStore is not a function` in `index.js`. The application also relies on `store.bind`, `store.loadMessage`, `store.contacts`, `store.messages`, and `store.chats`, so production must not be deployed with the current Baileys 7 and store assumptions. No production upgrade was performed; the current unpinned dependency state is treated as unsafe until a deliberate store/LID migration or a separately verified pinned compatible version is completed.

## Resolution after startup verification

The production dependency is now pinned to `@whiskeysockets/baileys@6.7.22`, which declares Node.js >=20 and matches the existing Jimp 1.x peer line. Because the package no longer exports `makeInMemoryStore`, the repository now uses `lib/in-memory-store.js` as a local compatibility layer for the exact store surfaces used by this bot. Startup was rerun successfully through the clean-session pairing prompt with no Baileys store exception; a live WhatsApp login was not performed in this sandbox.

The repository currently reports 20 production dependency advisories from `npm audit --omit=dev` (1 low, 6 moderate, 9 high, 4 critical). These were not auto-fixed because forced audit remediation could change unrelated working packages. This remains a pre-deployment review item.

## TRASHCORE API V2.7.0 audit

The live dashboard at [TRASHCORE API](https://api.drextrash.online) reported version 2.7.0, no API key requirement, and the following tested response groups:

- Anime: `/anime/search`, `/anime/trending`, and `/anime/airing` returned HTTP 200 JSON with `status: true` and structured `result` data. `/anime/:id` is used by `.animedetails` and follows the documented AniList-ID format.
- YouTube: `/search/youtubev2` returned HTTP 200 JSON with video IDs, URLs, titles, channels, thumbnails, durations, views, and descriptions. `/downloader/yta` returned HTTP 500 with upstream HTTP 403, and `/downloader/ytmp3v1` returned HTTP 500 with upstream HTTP 451, so existing YouTube download providers were not replaced.
- Lyrics: `/lyrics`, `/lyrics/track`, and `/lyrics/search` returned HTTP 200 JSON. Responses included artist, title, lyrics text, line count, and search metadata.
- Sports: `/sport/teamsearch`, `/sport/playersearch`, `/sport/venuesearch`, `/sport/gameevents`, and `/livescore` returned HTTP 200 JSON with structured team, player, venue, head-to-head, and live-score data.

Connected commands are `.searchanime` with MAL fallback, `.animetrending`, `.animeairing`, `.animedetails`, `.epytsearch`/`.ytfind` with EliteProTech fallback, `.eplyrics`/`.lyricsapi` with EliteProTech fallback, `.livescore`, `.teamsearch`, `.playersearch`, `.venuesearch`, and `.h2h`. All TRASHCORE calls use a 12-second timeout and remain optional, so a provider outage does not prevent startup.

[1]: https://api.drextrash.online "TRASHCORE API V2.7.0 dashboard"
