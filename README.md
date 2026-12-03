# 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 · 𝙑𝟭

𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 is a WhatsApp multi-device bot based on Baileys. The imported command set is included, with secrets removed and runtime identity, themes, sessions, and API keys moved to environment variables.

## Pairing

The repository includes the requested phone-number pairing dashboard in `Pair.js`:

```bash
npm install
npm run pair
```

Open the printed URL, enter the WhatsApp number with country code and digits only, then use the code in WhatsApp under **Linked devices -> Link a device -> Link with phone number instead**. `PAIR_API_KEY` can protect the pairing endpoint. The main bot also supports terminal pairing when no session exists.

Never commit the `session/` directory or a WhatsApp credential file.

## Run the bot

1. Install Node.js 20 or newer and FFmpeg.
2. Copy `.env.example` to `.env` and set `OWNER_NUMBER` and any branding values.
3. Install packages with `npm install`.
4. Run `npm start`.
5. For a first connection, use the displayed pairing flow or `npm run pair`.

## APIs and dependencies

Baileys is pinned to the tested `@whiskeysockets/baileys@6.7.22` line; do not replace it with `latest` without completing a separate v7 compatibility migration. The repository supplies a local compatibility store because the installed Baileys line does not export `makeInMemoryStore`. No separate WhatsApp API key is required for the linked-device method. MongoDB is optional and is only needed if the database mode is changed to a MongoDB URI.

The following commands need optional credentials or may depend on third-party endpoints: weather needs `OPENWEATHER_API_KEY`, movie search needs `OMDB_API_KEY`, Tenor emoji features need `TENOR_API_KEY`, and legacy downloader/AI compatibility commands use the provider variables documented in `.env.example`. These keys are intentionally blank by default. Some downloader and scraper features call public third-party sites and may stop working if those sites change; they are not guaranteed APIs.

To enable the tested KnightBot music path, set `KNIGHTBOT_API_KEY` in `.env` (the provider documents `knight` as its public key) and use `.play2 <song name or YouTube URL>` or `.song2 <song name or YouTube URL>`. Song names are resolved through the existing YouTube search helper before KnightBot receives the selected URL. If KnightBot is unavailable or times out, the command falls back to the existing BK9 provider. The provider's hosted audio URLs are temporary, so the bot sends the remote MP3 directly and does not retain local temporary files.

TRASHCORE API V2.7.0 is also optional and requires no API key. Its tested base URL is `TRASHCORE_API_BASE=https://api.drextrash.online`. The existing `.searchanime` command uses TRASHCORE Anime search first and keeps its MAL fallback. New commands are `.animetrending`, `.animeairing`, `.animedetails <AniList ID>`, `.livescore`, `.teamsearch <name>`, `.playersearch <name>`, `.venuesearch <name>`, and `.h2h <team vs team>`. Existing `.epytsearch`/`.ytfind` and `.eplyrics`/`.lyricsapi` use the tested TRASHCORE search/lyrics routes first and retain their EliteProTech fallbacks.

TRASHCORE Anime search, trending, airing, YouTube search, lyrics, team/player/venue search, head-to-head, and live-score endpoints returned successful JSON during the audit. Its tested YouTube audio/download routes returned provider errors (HTTP 500 with upstream HTTP 403/451), so existing YouTube download providers were not replaced.

## License

This repository uses the **MIT License**. See [`LICENSE`](LICENSE). The license file also preserves the upstream attribution for imported portions of the command set. Third-party packages and external services remain subject to their own licenses and terms.

## Verified optional commands

- `.nsfwcheck <text>` (aliases: `.moderate`, `.textcheck`) checks text with OmegaTech and returns a clean/profanity verdict.
- `.megaupinfo <megaup.net URL>` (alias: `.megainfo`) returns MegaUp filename and size metadata only. It does not download files because the provider download URL currently returns a Cloudflare challenge.

The following EliteProTech commands passed live endpoint tests and are optional:

- `.epai <prompt>` (alias: `.eliteai`) asks the EliteProTech AI endpoint.
- `.epytsearch <query>` (alias: `.ytfind`) searches YouTube and returns up to five links.
- `.epcurrency <amount> <from> <to>` (alias: `.convertcurrency`) converts currencies, while `.epcurrency list` lists available currencies.
- `.eplyrics <song or artist>` (alias: `.lyricsapi`) searches lyrics.
- `.epgithub <username>` (alias: `.githubinfo`) looks up a GitHub profile.
- `.eliteapimenu` opens an interactive list of the optional commands.

Examples:

```text
.nsfwcheck hello world
.moderate text to check
.textcheck another message
.megaupinfo https://megaup.net/<file-id>/<filename>
.megainfo https://megaup.net/<file-id>/<filename>
```

These commands use short request timeouts and graceful error messages. They are loaded without making network requests, so an API outage cannot prevent the bot from starting. See [API-REPORT.md](API-REPORT.md) for the test results.

## Branding

Set `BOT_NAME`, `BOT_VERSION`, `DEVELOPER_NAME`, `BOT_FOOTER`, `OWNER_NAME`, `OWNER_NUMBER`, `WATERMARK`, `AUTHOR_NAME`, `THEME_EMOJI`, and link variables in `.env`. The safe defaults are **𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 · 𝙑𝟭** with **© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎** as the footer/sticker credit. No private phone number, session, or API key is stored in the repository.

## Security note

The original archive contained embedded credentials and an updater that could write files from a remote repository. Those values were removed or converted to environment variables before import. Any credentials that were previously published elsewhere should be revoked and replaced.

## License and credits

The imported command set retains its upstream `LICENSE` and in-file attribution. Review the upstream license and third-party service terms before deployment.

## Command plugins

EXPLORE-MD uses a generated plugin registry instead of a monolithic command switch. The compatibility entry point is `XliconV4.js`, while `plugins/explore-command-handler.js` performs message normalization and dispatches commands through `plugins/command-registry.js`.

Command implementations are organized under `plugins/commands/`: related aliases share one plugin file, games are under `plugins/commands/games/`, downloaders and media commands are under `plugins/commands/downloader/`, and other commands are grouped into `anime`, `group`, `owner`, `menus`, `tools`, and `general`. The source-preserving migration utility is `scripts/migrate-command-plugins.js`.
