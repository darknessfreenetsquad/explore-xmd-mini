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

Baileys is already declared as `@whiskeysockets/baileys`; no separate WhatsApp API key is required for the linked-device method. The bot does require Node.js, FFmpeg, and the npm dependencies in `package.json`. MongoDB is optional and is only needed if the database mode is changed to a MongoDB URI.

The following commands need optional credentials or may depend on third-party endpoints: weather needs `OPENWEATHER_API_KEY`, movie search needs `OMDB_API_KEY`, Tenor emoji features need `TENOR_API_KEY`, and legacy downloader/AI compatibility commands use the provider variables documented in `.env.example`. These keys are intentionally blank by default. Some downloader and scraper features call public third-party sites and may stop working if those sites change; they are not guaranteed APIs.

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

## Button-driven plugin menu

The bot now has a modular plugin catalog under `plugins/features/` and optional API handlers under `plugins/api/`. Send `.menu` to open the WhatsApp button/list menu, choose a category, then select a feature. The selected feature is dispatched to its existing command handler. The API plugins are loaded independently and handle their own provider errors.

The first migration pass moves the menu catalog and the verified optional API commands into the plugin loader. The imported legacy command set remains in `XliconV4.js` during this compatibility phase; it has not yet been fully split into individual command plugins. This keeps existing commands intact while the migration continues.

## Branding

Set `BOT_NAME`, `BOT_VERSION`, `DEVELOPER_NAME`, `BOT_FOOTER`, `OWNER_NAME`, `OWNER_NUMBER`, `WATERMARK`, `AUTHOR_NAME`, `THEME_EMOJI`, and link variables in `.env`. The safe defaults are **𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 · 𝙑𝟭** with **© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎** as the footer/sticker credit. No private phone number, session, or API key is stored in the repository.

## Security note

The original archive contained embedded credentials and an updater that could write files from a remote repository. Those values were removed or converted to environment variables before import. Any credentials that were previously published elsewhere should be revoked and replaced.

## License and credits

The imported command set retains its upstream `LICENSE` and in-file attribution. Review the upstream license and third-party service terms before deployment.
