# SILA MD

SILA MD WhatsApp Bot — public bootstrap.

This repo contains ONLY the launcher. The full bot core lives in the **private** repo `siladata2/rich2` and is auto-downloaded on first boot using a `GITHUB_TOKEN` env var (with access to the private repo).

## Setup
1. Deploy this repo (Pterodactyl/Heroku/Railway).
2. Set env var `GITHUB_TOKEN` = a GitHub token with read access to `siladata2/rich2`.
3. Start — `node index.js`:
   - Downloads the private core tarball → `core/` (first boot only)
   - Installs nothing extra — runs `node core/index.js`
4. Pair via the pairing code shown in console.

> Core code updates: replace `core/` or delete it to force re-download.
