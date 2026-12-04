# EXPLORE-MD API command audit

**Audit date:** 2026-12-04
**Repository:** `darknessfreenetsquad/explore-xmd-mini`
**Commit audited:** `f3cad54` (`Split commands into categorized plugins`)

## Scope and method

The repository currently loads **1,041 registered command names** from the plugin registry. The audit inspected the generated command plugins and shared clients, then made real bounded requests rather than treating source URLs as proof of availability.

The deterministic audit runner tested **38 command-level request shapes** with a nine-second request timeout and bounded concurrency. It also extracted **148 unique external hosts** from the JavaScript source and performed one bounded HTTPS root probe per host. Root probes are reported only as reachability evidence; they are not treated as command success. Commands that require a WhatsApp image, group context, owner permission, a user-supplied URL, or a provider key still need an account-level test.

The runner used for this audit is [scripts/api-command-audit.js](/home/ubuntu/explore-xmd-mini/scripts/api-command-audit.js). It does not print or persist API keys.

## Live command-path results

### Working in this audit

These providers returned HTTP 200 with a usable JSON response for the tested command-shaped request:

- **OmegaTech:** `.nsfwcheck` with clean text and `.megaupinfo` with the supplied valid MegaUp URL. Missing text returned HTTP 400 with `text is required`; an invalid MegaUp URL returned HTTP 400 with `Valid megaup.net url is required`. The metadata path is working. The MegaUp `downloadUrl` itself is not considered a working downloader: the previous direct ranged/HEAD check returned HTTP 403 from the download host.
- **EliteProTech:** `.epytsearch`, `.epcurrency`, `.eplyrics`, and `.epgithub` returned HTTP 200 with the expected JSON families. `.epai` returned HTTP 200 in the earlier audit but timed out once in this pass at 9 seconds; it remains an optional, slow provider and should not be treated as guaranteed success on every request. Missing `.epai` prompt returned HTTP 400 with a clear provider error.
- **TRASHCORE:** `.searchanime`, `.epytsearch`/`.ytfind` search, `.eplyrics`, and `.teamsearch` returned HTTP 200 with structured results. The existing sports wrappers therefore remain viable for team/player/venue/live-score functions, subject to the separate command inputs.
- **MangaDex:** `.searchchapter` returned HTTP 200 with the expected manga/chapter response structure.
- **Quran endpoint:** `.quran` prerequisite list and surah requests returned HTTP 200. The command also depends on Google translation calls, so the full WhatsApp response remains a multi-provider flow.
- **Popcat:** `.itunes` returned HTTP 200 with track metadata.
- **GitHub:** the public user request used by GitHub lookup returned HTTP 200.
- **Urban Dictionary:** `.define` returned HTTP 200 with a `list` response.
- **Bible API:** `.bible` returned HTTP 200 with reference, verses, and text.
- **Nekos Life:** `.fact` returned HTTP 200 with a fact response.

### Failed, unavailable, or contract-mismatch results

- **TRASHCORE YouTube download:** the tested `/downloader/yta?url=...` request returned HTTP 500 because the provider requires `q`. Retesting with the documented-looking `q=...` form reached the provider but returned HTTP 500 because its upstream returned HTTP 403. This endpoint was not connected as a replacement for the existing YouTube download path.
- **Siputzx YouTube audio:** both the missing-parameter probe and a valid YouTube URL request returned HTTP 404, `Route not found on upstream nodes`. The current `play`/`song` plugin must not rely on this endpoint without a separately verified replacement.
- **BK9 YouTube audio:** the valid `download/ytmp3` request returned HTTP 404 in this pass. This affects the BK9 fallback used by `.play2`/`.song2` when KnightBot is unavailable. The code still catches provider failures; this result means the fallback is presently unavailable, not that the command handler crashes.
- **BK9 SoundCloud search:** returned HTTP 404. `.searchsoundcloud` is not verified working.
- **Neastooid Spotify:** missing-parameter and valid public Spotify-track probes failed at network connection level. `.spotify` is not verified working.
- **Vreden MediaFire:** the endpoint failed at network connection level in the sandbox. `.mediafire` is not verified working.
- **BTCH Google image:** the endpoint failed at network connection level. This also affects the random provider list used by `.gimage`/`.googleimg`/`.imggoogle` when that provider is selected.
- **Some Random API anime quote:** returned HTTP 404. `.animequote` is not verified working.
- **Weeb API:** returned HTTP 500 with `An error occurred. Try again later`. `.waifu` is not verified working through this provider.
- **Waifu.pics:** failed at connection level in this environment, including the invalid-route control request. SFW reaction commands using this provider are not proven live by this pass.
- **Dikaardnt APK search:** returned HTTP 404. `.apksearch` is not verified working.
- **trace.moe:** the unauthenticated empty request returned HTTP 405, which is consistent with the command requiring an uploaded image URL; a complete command test requires a real WhatsApp image/upload flow and was not falsely marked successful.

The targeted pass contained 18 HTTP 200 responses, 3 HTTP 400 validation responses, 3 HTTP 500 provider/upstream errors, 6 HTTP 404 route errors, 6 network failures, 1 timeout, and 1 HTTP 405 method/input-context result. Validation errors are not failures when they correctly reject missing or invalid command input.

## Shared clients and optional keys

The OmegaTech, EliteProTech, and TRASHCORE clients load without making network requests, and their command wrappers catch provider errors. They therefore do not block startup when optional providers are unavailable.

`KNIGHTBOT_API_KEY` is **not configured in this audit environment**. The KnightBot wrapper correctly returned its local `missing-key` error without making a provider request. `XLICON_API_KEY` is also not configured, so the legacy `global.api` features depending on that key are classified as **missing-key**, not working. No key value was written to this report.

The earlier documented KnightBot test remains valid as historical evidence: with a configured key, `/api/download/ytaudio` returned a playable MP3 URL, while missing-key, missing-URL, and invalid-URL cases returned controlled errors. The existing `.play2`/`.song2` optional path should remain disabled until `KNIGHTBOT_API_KEY` is supplied and a real WhatsApp audio send is tested.

## Host-level inventory

The source inventory found 148 unique external hosts. The bounded root probes returned 101 HTTP 200 responses, 13 HTTP 403 responses, 2 HTTP 400 responses, 2 HTTP 503 responses, 2 HTTP 404 responses, 1 HTTP 521 response, 22 network failures, and 5 timeouts.

These numbers are deliberately not command success counts. A 200 root response can still mean that a specific downloader route is gone, while a 403 root response may be an anti-bot block rather than a permanently dead service. The command-level results above are the authoritative results for the selected API paths.

## Replacement research and decision

No replacement API was integrated in this pass. The failed providers did not produce a replacement that passed a real command-shaped test, so replacing them would violate the requirement to preserve working behavior and avoid unverified integrations.

For YouTube search, the official YouTube Data API provides a supported `search.list` endpoint but requires an API key and a configured project/quota. It is suitable for metadata search only, not direct audio downloading. [1]

For SoundCloud, the official API exposes track search and preview/stream-related resources, but its documented API uses OAuth/client authorization and does not provide a drop-in anonymous downloader endpoint. [2] It is therefore not a safe replacement for `.searchsoundcloud` without credentials and a new response/send design.

For Google image search, Google’s Custom Search JSON API returns JSON image results but requires both an API key and a Programmable Search Engine ID. Google’s current documentation also says the service is closed to new customers and scheduled for transition by January 1, 2027. [3] It was rejected as a new dependency for this bot.

The Siputzx repository found during research describes the service infrastructure but does not provide a verified current YouTube downloader route. The separate public API catalog found in search lists AI routes rather than a maintained replacement for the failed downloader route. [4] No Siputzx replacement was integrated.

## Registration, syntax, dependencies, and startup

The registry check passed with **1,041 commands** and no missing entries among the tested API commands, including `nsfwcheck`, `megaupinfo`, `epai`, `epytsearch`, `epcurrency`, `eplyrics`, `epgithub`, anime/search/sports commands, music commands, `spotify`, `gimage`, and `quran`.

`npm run check` passed for **596 JavaScript files** and the legacy JSON-with-`.js` assets. `npm ls --depth=0` passed with the pinned `@whiskeysockets/baileys@6.7.22` dependency. The startup smoke test reached the normal pairing-number prompt and did not crash; it stopped only because this sandbox cannot complete WhatsApp pairing interactively. It printed the expected warning that `OWNER_NUMBER` is not configured.

No production command, API client, menu, Baileys behavior, or fallback was changed by this audit. The only repository file added is the bounded audit runner listed above. The raw generated result file and a transient startup database artifact were removed before completion.

## Final disposition

**APIs confirmed working in this pass:** OmegaTech NSFW/MegaUp metadata, EliteProTech search/currency/lyrics/GitHub, TRASHCORE anime/search/lyrics/sports, MangaDex, Quran, Popcat, GitHub, Urban Dictionary, Bible API, and Nekos fact.

**APIs rejected or currently unavailable:** Siputzx downloader, BK9 YouTube/SoundCloud routes, Neastooid Spotify, Vreden MediaFire, BTCH image search, Some Random API anime quotes, Weeb API, Waifu.pics in this environment, Dikaardnt APK search, and TRASHCORE YouTube downloading due to upstream 403.

**New APIs integrated:** none. Existing working integrations were preserved. No new command names were added.

**Remaining deployment requirements:** configure `OWNER_NUMBER`; configure and separately test `KNIGHTBOT_API_KEY` if `.play2`/`.song2` should use KnightBot; test pairing, session reload, a real WhatsApp audio send, media-upload flows such as `.traceanime`, and group/owner permissions on a controlled account. Do not advertise the currently failing downloader/image providers as guaranteed features until their routes are replaced and tested.

## References

[1]: https://developers.google.com/youtube/v3/docs/search/list "YouTube Data API search.list documentation"

[2]: https://developers.soundcloud.com/docs/api/explorer/ "SoundCloud Public API Specification"

[3]: https://developers.google.com/custom-search/v1/overview "Google Custom Search JSON API overview"

[4]: https://github.com/siputzx/apisku "Siputzx API service repository"
