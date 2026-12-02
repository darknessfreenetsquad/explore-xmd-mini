# API integration report

## Successfully tested and integrated

- **OmegaTech NSFW Detect**: tested with clean text and profanity; both responses were correct. Integrated as `nsfwcheck` with aliases `moderate` and `textcheck`.
- **OmegaTech MegaUp metadata**: tested with a valid `megaup.net` URL and an invalid URL; validation and error responses worked. Integrated as `megaupinfo` with alias `megainfo`. It returns metadata only and does not download media.

Both commands use a short timeout and catch errors so an unavailable optional API cannot stop EXPLORE-MINI from starting.

## Tested and rejected

- The MegaUp `downloadUrl` was tested with a HEAD request and returned HTTP 403 with a Cloudflare challenge. Automatic MegaUp downloading was rejected and is not integrated.
- AllNeedTools was not called or integrated. It remains a developer-only resource as requested.

## New commands

```text
.nsfwcheck <text>
.moderate <text>
.textcheck <text>
.megaupinfo <megaup.net URL>
.megainfo <megaup.net URL>
```
