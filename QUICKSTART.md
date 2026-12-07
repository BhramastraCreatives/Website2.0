# Quick Start — Bhramastra Creative’s (React + Vite)

Get the site running locally in about two minutes. For the full project guide, see [README.md](README.md).

## 1. Requirements

- **Node.js 18 or newer** (check with `node -v`)
- npm (comes with Node)

## 2. Install and run

```bash
cd bhramastra-react
npm install          # first time only
npm run dev          # opens on http://localhost:5173
```

The dev server reloads automatically when you save a file.

**Shortcut on macOS:** double-click `Start Website.command` in Finder. It installs dependencies on the first run, starts the dev server and opens the site in your browser. Close the Terminal window to stop it. If macOS blocks it the first time, right-click the file and choose **Open**.

## 3. Optional: turn on the Lily chat

Lily only answers when the page is opened inside Claude. To make her answer anywhere else:

```bash
cp .env.example .env
```

Then set `VITE_CHAT_ENDPOINT` in `.env` to your own server endpoint. It receives `POST { system, messages }` and must return `{ text }`. Never put an AI API key in front-end code. Restart `npm run dev` after editing `.env`.

## 4. Make your first edits

Most content changes don’t need any component code:

| What | File |
|---|---|
| Email, phone, social links, nav menu | `src/data/site.js` |
| Services, case studies, stats, process, clients | `src/data/content.js` |
| Packages, prices, order bump, upsell | `src/data/packages.js` |
| Colours, fonts, container width | `src/styles/tokens.css` |
| Lily’s knowledge and tone | `LILY_RULES` in `src/utils/aiClient.js` |

Before going live, replace the placeholder phone number and add real social URLs in `src/data/site.js`.

## 5. Build and deploy

```bash
npm run build        # outputs the production site to dist/
npm run preview      # check the build on http://localhost:4173
```

Upload the **contents** of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, Hostinger, cPanel, etc.). Every page is prebuilt as its own HTML file with clean URLs (`/pricing/`), so no server rewrite rules are needed. Serve it from the domain root.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server (port 5173) |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build (port 4173) |
| `npm run push` | Commit all changes and push to GitHub, which redeploys the live site. Add a message with `npm run push -- "Update prices"` |

## Pages

`/` Home · `/about/` · `/services/` (+ six pages under `/services/…/`) · `/work/` · `/pricing/` · `/contact/` · `/audit/` · `/checkout/` → `/payment/` → `/upsell/` → `/thanks/`

Checkout and payment need a package chosen on Pricing first; upsell and thanks need a completed payment. Visiting them directly sends you back.

## Troubleshooting

- **`npm install` fails or the dev server won’t start:** check `node -v` is 18+, then delete `node_modules` and `package-lock.json` and run `npm install` again.
- **Port 5173 is busy:** Vite picks the next free port and prints it, or run `npm run dev -- --port 3000`.
- **`.env` change has no effect:** variables must start with `VITE_`, and the dev server must be restarted.
- **Forms “submit” but nothing arrives:** expected. Forms and payment are demos until you connect a form service and Razorpay/Stripe (see “Remaining limitations” in the README).
