`latest`, which resolved to Baileys 7.0.0. The installed v7 package requires Node.js >=20 and loaded through CommonJS for the tested exports, but it removed `makeInMemoryStore`. The actual bot failed at startup under that state. The official migration guide also documents ESM-only packaging, LID/PN identifier changes, ACK behavior changes, and slimmer protobuf helpers: [Baileys v7 migration guide](https://baileys.wiki/migration/v7).

The production dependency is now pinned to `@whiskeysockets/baileys@6.7.22`, which matches the existing Jimp 1.x peer line and Node.js 20+ runtime. Because this release also does not expose the old store helper, `lib/in-memory-store.js` now provides the exact store surface used by this repository: `bind`, `loadMessage`, `loadMessages`, `mostRecentMessage`, `contacts`, `messages`, `chats`, `groupMetadata`, and `presences`. This is a deliberate compatibility repair, not an unverified production upgrade to v7. A separate Baileys 7 migration remains out of scope for deployment until LID/session/socket behavior is tested with a real account.

## KnightBot API testing

The tested endpoint was `GET /api/download/ytaudio` using the provider's documented API key and a YouTube URL, based on the [official KnightBot site](https://knightbotapi.stream/) and [official documentation](https://knightbotapi.stream/docs).

The valid request returned HTTP 200, `success: true`, title, thumbnail, `format: "128kbps"`, and a hosted MP3 URL. A ranged request to that MP3 returned HTTP 206, `Content-Type: audio/mpeg`, and a valid byte range. The measured file size was 3,744,645 bytes. Provider latency was approximately 14–16 seconds; the wrapper timeout is 20 seconds.

Missing API key returned HTTP 401. Missing URL returned HTTP 400. Invalid or unsupported URLs returned provider HTTP 500 JSON errors. Header authentication using `X-API-Key` worked. Query-only music search produced a provider-side HTTP 500 `Header overflow`, so the bot deliberately performs name-to-URL resolution with the existing YouTube search helper and sends the selected URL to KnightBot.

The integrated path is optional and cannot prevent startup. If `KNIGHTBOT_API_KEY` is absent or KnightBot fails, `play2` and `song2` fall back to BK9. The implementation sends the remote audio URL to WhatsApp and creates no local temporary file.

## Menu and themes

The `setmenu` validation now accepts only the implemented modes `v1` through `v7`; stale `v8` through `v12` values are rejected. Existing image and video theme assets were preserved. Theme persistence and actual WhatsApp rendering require a connected account and were not claimed as live-tested in the sandbox.

The categorized menu includes only statically registered command labels in its inspected branches. The music line includes `play`, `song`, `play2`, `song2`, and `lyricsapi`. The audit also retained internal legacy variable names where changing them would risk functionality; user-facing EXPLORE-MD branding was updated without deleting working command logic.

## Other repairs included

Pairing now defaults to `pair-session` rather than sharing the bot's `session` directory, accepts `x-pair-key` when configured, and no longer defines duplicate health routes. `start.js` avoids restart loops after clean exits and duplicate restarts during IPC reset while retaining delayed restart behavior for crashes. Startup output no longer exposes the previous hardcoded email or Instagram details, and missing `OWNER_NUMBER` produces an explicit warning instead of silently misrepresenting owner functionality. The full repository checker now covers JavaScript and legacy JSON-with-`.js` assets.

## Files changed in the audit commit

- `.env.example`
- `API-REPORT.md`
- `AUDIT-REPORT.md`
- `Pair.js`
- `README.md`
- `XliconV4.js`
- `index.js`
- `package.json`
- `package-lock.json`
- `settings.js`
- `src/database.js`
- `start.js`
- `lib/in-memory-store.js`
- `lib/knightbot.js`
- `scripts/check-js.js`

## Remaining deployment requirements

Before deployment, set and verify `OWNER_NUMBER`, review optional provider keys, and perform a controlled real-account test covering pairing-code completion, session save/reload, `sendMessage`, audio delivery through `play2`/`song2`, reconnect handling, group metadata/admin operations, and theme switching. Keep `PAIR_API_KEY` enabled when the dashboard is exposed beyond localhost, and keep `pair-session` separate from the main bot session.

Review the 20 production npm audit advisories before public deployment. Do not replace the pinned Baileys version with `latest` or Baileys 7 until a separate migration branch verifies LID/PN mapping, session persistence, socket methods, and real pairing behavior.

**References**

[1]: https://baileys.wiki/migration/v7 "Baileys v7 migration guide"
[2]: https://knightbotapi.stream/ "KnightBot API official site"
[3]: https://knightbotapi.stream/docs "KnightBot API official documentation"
