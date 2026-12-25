# GymFit

A gym website: plans, weekly class timetable with women-only classes, coaches, free-trial requests and an owner screen. French, English and Arabic, light and dark, made for phones first.

**Live demo:** https://gymfit.ilyass-bd.workers.dev

GymFit is an invented business. Names, prices, times and contacts are samples.

| Home | Timetable | Arabic | Owner screen |
|---|---|---|---|
| ![Home](screenshots/home.png) | ![Timetable](screenshots/timetable.png) | ![Arabic](screenshots/arabic.png) | ![Owner](screenshots/owner-requests.png) |

## What it brings the gym

- A free first session is offered on the first phone screen, with a call link and the women’s hours.
- A visitor picks 1, 3 or 12 months: the barbell loads and the price per month appears.
- Visitors book their trial on a class from the timetable; the owner sees the day and time.
- Trial requests arrive in one list, with tap-to-call and WhatsApp buttons.
- The owner marks each request new, contacted, joined or closed.

## Adapt it for a real client

Everything is in `site.config.json`: name, logo (`public/`), colours, WhatsApp number, phone, address, hours, women's hours, plans, coaches and classes. The WhatsApp number is empty until you fill it in.

## Run it

```
npm install
npm start
```

Create a file named `.dev.vars` with `OWNER_KEY=your-password` first. The site opens on http://localhost:8787, the owner screen on http://localhost:8787/#/owner.

`npm test` checks the server and the rules.

## Put it online (free, Cloudflare)

```
npx wrangler d1 create gymfit
```

Copy the printed id into `wrangler.jsonc`, then:

```
npx wrangler d1 execute gymfit --remote --file=schema.sql
npm run deploy
npx wrangler secret put OWNER_KEY
```

## Good to know

- The React site and a small Cloudflare Worker live together. Requests are saved in a D1 (SQLite) database.
- Requests older than 180 days are deleted when a new one arrives.
- Spam protection is light: a hidden field and 3 requests per phone number every 10 minutes. A busy public site should add Cloudflare Turnstile.
- There is no online payment. The gym takes payment at the desk.
