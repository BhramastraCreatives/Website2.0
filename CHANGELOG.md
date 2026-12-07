# Change log

A running record of every change Claude makes to this project. New entries go at the bottom. Earlier entries are never edited or removed.

Entries before 2026-12-07 were reconstructed from git history and the saved Claude chat transcripts.

---

## 2026-11-22: Quick start guide and launcher

Made in the old copy at `~/Downloads/bhramastra-react`, and copied into this folder on 2026-12-01.

- **Added `QUICKSTART.md`:** requirements, install and run, the optional Lily chat endpoint, where to edit content, build and deploy, commands, pages and troubleshooting.
- **Added `Start Website.command`:** double-click in Finder to install dependencies on the first run, start the dev server and open the site in the browser. Made executable.
- **Edited `QUICKSTART.md`:** added a note about the launcher under "Install and run".

## 2026-12-01: Connected to the company GitHub

From a command block Claude wrote, run by hand in Terminal.

- Copied `QUICKSTART.md` and `Start Website.command` from the Downloads copy into this folder.
- Set the git remote `origin` to `https://github.com/BhramastraCreatives/Website2.0.git`. Before this it was the placeholder `YOUR-USERNAME/REPO-NAME`.
- Set this repo's git identity to `BhramastraCreatives <hello@bhramastra.com>`.
- Rewrote the first commit under that identity as `820046f Initial commit`.
- The first push failed with "Repository not found". It was later pushed using a GitHub CLI browser login.

## 2026-12-02: GitHub Pages deploy (commit `a041e29`)

- **Added `.github/workflows/deploy.yml`:** builds the site and publishes it to GitHub Pages on every push to `main`.
- DNS for the custom domain was set up by hand at the domain registrar: four GitHub Pages A records and a `www` CNAME. No files changed.

## 2026-12-02: Website change list (commit `107c84c`)

- **Contact details** (`src/data/site.js`, `index.html`): email changed to `hellobhramastra@gmail.com`. The placeholder phone number was replaced with `+91 81122 05757`.
- **Lily chat switched off** (`src/layouts/MainLayout.jsx`, `src/components/Footer.css`, `src/utils/aiClient.js`): the chat widget is no longer rendered. Comments explain how to restore it and its footer padding.
- **Home page** (`src/pages/Home.jsx`): Stats counters and the "Selected work" scroller hidden, with comments on how to restore them.
- **Portfolio** (`src/data/content.js`): `PROJECTS` now holds only TheChessNook (40K+ views). The old sample case studies moved to `SAMPLE_PROJECTS`, kept for later.
- **Push shortcut** (`scripts/push.js`, `package.json`, `QUICKSTART.md`): `npm run push -- "message"` commits everything and pushes, which redeploys the live site.

## 2026-12-06: Claude skills copied in (not committed)

- Copied the Claude skills folders from the Rating Booster project into `.claude/skills/` and `.agents/skills/`.

## 2026-12-06: SEO and content revamp (not committed)

- **Clean URLs and prerendering:** pages moved from `/#/…` to real paths such as `/services/social-media-marketing/`. Every page is pre-built as HTML with its own title, description, canonical URL, social tags and structured data (`src/entry-server.jsx`, `scripts/prerender.mjs`, `src/data/seo.js`, `vite.config.js`, `src/App.jsx`, `src/main.jsx`). Added `sitemap.xml`, `robots.txt` and a 404 page (`src/pages/NotFound.jsx`). Old `#/` links redirect (`src/utils/legacyHash.js`).
- **Six service pages:** `src/pages/ServicePage.jsx` and `.css`, with content in `src/data/services.js`. `SERVICES` and `SERVICE_SHORT_NAMES` in `content.js` now come from `services.js`.
- **New shared components:** `Breadcrumbs`, `Faq`, `ServiceArt`, `ServiceCard`, `Arrow`.
- **Home page:** new keyword-led H1, plus new About, Why Choose Us, Our Work and FAQ sections (`src/components/home/About`, `WhyUs`, `HomeFaq`, `Work`). Removed the client ticker of sample names (`CLIENTS` deleted from `content.js`) and the made-up "3.5x ROAS" figure. Section number labels such as "01 — Services" removed.
- **Images:** an illustration per service (`src/assets/`), a social share image per page (`public/og/`) and `public/logo.png`.
- **Forms** (`src/utils/enquiry.js`, `ContactForm.jsx`, `Audit.jsx`): enquiries open the visitor's email app, filled in and addressed to the agency. If `VITE_FORM_ENDPOINT` is set, they go to that form service instead (`.env.example`).
- Many style and markup updates across pages, components and `src/styles/`. Run `git status` for the full file list.

## 2026-12-06: One-line text (not committed)

- Shortened paragraphs, list items, card text and FAQ answers on the Home, About, Services and Work pages to one line each. This covers `PROCESS_STEPS`, `VALUES`, `ABOUT`, `WHY_US` and `HOME_FAQ` in `content.js`, the service card text and the footer tagline.
- The six service pages keep their full copy for SEO. Contact, Pricing and Audit are unchanged.

## 2026-12-07: TheChessNook card links to its site (not committed)

- **`src/components/ProjectCard.jsx`:** when a project has a `url`, its name becomes a link that opens in a new tab. It has an arrow icon and announces "opens in a new tab" to screen readers.
- **`src/components/ProjectCard.css`:** the link covers the whole card. Added the arrow hover and the focus outline.
- **`src/data/content.js`:** added `url: 'https://www.thechessnook.com/1'` to the TheChessNook project, written over several lines.

## 2026-12-07 09:00: Edits made outside Claude

Not made by Claude; recorded so the history is complete.

- `src/data/content.js` and `src/components/home/Work.jsx` were saved from the editor at 09:00, right after the entry above. That save:
  - changed TheChessNook's result from `40K+ views` to `15K+ views`.
  - changed the home Work text from "passed 40,000 views." to "passed 15,000 views last month."
  - removed the new `url` field and put the entry back on one line, probably from an editor tab that still showed the older text.

## 2026-12-07: TheChessNook link restored (not committed)

- **`src/data/content.js`:** added `url: 'https://www.thechessnook.com/1'` back to the TheChessNook project, written over several lines. Kept the `15K+ views` result from the 09:00 edit.
- **Added `CHANGELOG.md`:** this file.
- **Added `CLAUDE.md`:** tells every Claude session in this folder to log its changes here.
- Not changed, but still saying 40,000 views: `src/data/services.js` (lines 183 and 372) and `src/data/seo.js` (line 37).

## 2026-12-07: TheChessNook logo on its card (not committed)

- **Added `src/assets/thechessnook-logo.webp`:** the TheChessNook logo supplied in chat, with the empty white margin trimmed, resized to 640 × 577 and saved as WebP (35 KB).
- **`src/data/content.js`:** imports the logo and adds `logo: { src, width, height }` to the TheChessNook project.
- **`src/components/ProjectCard.jsx`:** when a project has a `logo`, shows it in the top of the card (lazy-loaded, with width and height set and alt text "TheChessNook logo"). The card's link still covers the logo, so clicking it opens the site.
- **`src/components/ProjectCard.css`:** the logo sits on a white plate with a soft shadow, and lifts slightly on hover.
- The card appears on both the home page and the Work page, so both show the logo.

## 2026-12-07: Website changes committed and pushed

- Committed every website change from the "(not committed)" entries above (2026-12-06 and 2026-12-07) in one commit on `main` and pushed it to GitHub, which redeploys the live site. This entry is part of that commit.
- **`.gitignore`:** added `.agents/` and `.claude/skills/`. The Claude skills copied in on 2026-12-06 stay on this Mac only and are not part of the commit.
