# SILA MD

SILA MD WhatsApp Bot — by **Sila Tech**. 500+ commands, on-demand pairing, one-click deploy.

## Quick start

| Step | Where |
|---|---|
| Deploy (Heroku) | **Deploy to Heroku** button (uses app.json) |
| Deploy (any panel/VPS) | Clone this repo → `npm install` → `node index.js` |
| Pair | 8-digit pairing code shown in console |
| Latest version | `.update` inside the bot |

## How it works

- This repo contains only the **loader**. The bot core is fetched automatically on first boot from the SILA MD update server — **no GitHub token, no license key needed**.
- After the core is in place, `node core/index.js` runs and shows the pairing menu.
- Updates are delivered in-bot via `.update` / `.restart`.

## Deploy

| Platform | How |
|---|---|
| Heroku | Template deploy (app.json) |
| Railway / Replit | Clone & run |
| Pterodactyl / VPS | `npm install; node index.js` |

## Developer

**Sila Tech** — siladata2 / SilaTechi
