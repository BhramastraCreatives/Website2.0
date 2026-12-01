# BHRAMASTRA CREATIVE’S — React + Vite

The Bhramastra Creative’s marketing site, moved from a single HTML file into a React app. The design, content, animations, forms, sales funnel and the Lily chat assistant all work the same way as before. The code is now split into reusable components, and the layout has been tested on desktop, tablet and mobile.

---

## Run it

Requirements: **Node.js 18 or newer** (built and tested on Node 22).

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server at http://localhost:5173
npm run build      # build the production site into /dist
npm run preview    # preview the production build at http://localhost:4173
```

### Deploying

Run `npm run build` and upload the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger, cPanel and so on). The app uses hash routing (`/#/pricing`), so the host needs **no server rewrite rules**. The build also works from a subfolder.

---

## Project structure

```text
src/
├── main.jsx              Entry point: fonts, global CSS, router, providers
├── App.jsx               Routes (inner pages are lazy-loaded)
├── layouts/
│   └── MainLayout.jsx    Nav, footer, chat, loader, cursor (shared by every page)
├── pages/                One file per page: Home, About, Services, Work,
│                         Contact, Pricing, Audit, Checkout, Payment, Upsell, Thanks
├── components/
│   ├── home/             Home sections: Hero, Marquee, Manifesto, Stats,
│   │                     Services, Showcase, Work, Clients, Process, Cta
│   └── …                 Shared parts: Navbar, Footer, ContactForm, ChatWidget,
│                         ProjectCard, OrderSummary, Reveal, PageShell, …
├── context/
│   ├── UiContext.jsx     Loader finished? Mobile menu open?
│   └── FunnelContext.jsx Package, order bump, upsell, payment, order ID
├── hooks/                useScroll, useInView, useCardFx, usePageMeta, useMediaQuery
├── data/                 ALL editable content: site.js, content.js, packages.js
├── styles/               tokens.css (colours/fonts), base.css, utilities.css
└── utils/                Validation, formatting, the AI client, legacy-link handling
```

Each component keeps its CSS in a file next to it, for example `Navbar.jsx` and `Navbar.css`.

### Editing content

You can make most changes without touching any component:

| To change… | Edit |
|---|---|
| Email, phone, social links, nav menu | `src/data/site.js` |
| Services, case studies, stats, process steps, client names | `src/data/content.js` |
| Package names, prices, features, order bump and upsell | `src/data/packages.js` |
| Colours, fonts, container width | `src/styles/tokens.css` |
| What Lily knows and how she answers | `LILY_RULES` in `src/utils/aiClient.js` |

---

## Pages and addresses

| Page | Address | Old address (still works) |
|---|---|---|
| Home | `#/` | `#hero` |
| About | `#/about` | `#page-about` |
| Services | `#/services` | `#page-services` |
| Work | `#/work` | `#page-work` |
| Pricing | `#/pricing` | `#page-pricing` |
| Contact | `#/contact` | `#page-contact` |
| Free audit | `#/audit` | `#page-audit` |
| Checkout → Payment → Upsell → Thank you | `#/checkout`, `#/payment`, `#/upsell`, `#/thanks` | `#page-checkout`, … |
| Home section (for example Services) | `#/?section=services` | `#services` |

The app converts old links, bookmarks and shared URLs automatically, both on page load and while it is running.

---

## Summary of architectural changes

- **One 500-line file → about 90 small modules.** Each section, page and widget is its own component. Content lives in `src/data/`, not in the markup.
- **Real routing.** The hand-written show/hide router became React Router (`HashRouter`) with nested routes, a shared layout and a fallback for unknown addresses. Funnel guards are a `<RequireFunnel>` component, using the same rules as before: checkout and payment need a package, and the upsell and thank-you pages need a completed payment.
- **State instead of DOM strings.** Checkout values, the order summary, form errors and chat messages are React state. There is no more `innerHTML` templating.
- **Clean CSS.** The original stylesheet redefined many rules three or four times (`.a1`–`.a6`, `.hv`, `.b1`, `.btn`, several duplicate media queries). Each rule is now written once with its final value, in design tokens plus per-component files with readable class names (`.service-card` instead of `.sv`, `.project-card` instead of `.pc`).
- **Reusable hooks.** One hook each for scroll handlers (throttled to one per frame), reveal-on-scroll, the card tilt and spotlight, page titles, and media queries.

## Improvements made

**Responsiveness**
- Checked at 1920, 1440, 1366, 1280, 1024, 768, 430, 390, 375 and 320px on every page, with no horizontal overflow and no clipped content.
- Tablet layouts adapt instead of just stacking: Pricing shows two cards side by side with the third centred, Work shows a 2-column grid, and Showcase shows 2 + 1 with a wide third card.
- Laptop range (821–1100px): nav spacing tightened so links never crowd the logo, and the hero emblem is sized down to stay clear of the title.
- Smaller section padding, card heights and marquee and gallery sizes on phones. Layout fixes for short landscape phones in the hero and the mobile menu.
- Buttons, menu items and inputs are at least 44–52px tall for touch. Inputs use 16px+ text so iOS doesn’t zoom on focus.
- The floating chat button no longer covers the footer’s copyright line on phones.

**Behaviour fixes**
- The mobile menu now resets `aria-expanded` when a link is tapped (the original left it stuck on “true”). It also closes on route change, closes if the window is resized to desktop, and has `aria-controls`.
- In-page jumps (Services, the enquiry form) now stop just below the fixed nav instead of hiding the heading under it.
- **Back to top** scrolls to the top of the current page. Before, on an inner page, it jumped to the home page.
- Refreshing mid-checkout no longer throws the visitor back to Pricing. Funnel state is kept for the browser session.
- Page changes jump straight to the top instead of slowly smooth-scrolling up through the old page.

**Performance**
- Fonts are self-hosted with `@fontsource`, so there is no third-party request to Google Fonts. Each font is downloaded only for the characters the page uses.
- Inner pages are code-split: the home page doesn’t download checkout code.
- All scroll effects (progress bar, nav, manifesto, process timeline, hero parallax) share frame-throttled listeners. Counters and the cursor update the DOM directly, so animations don’t trigger React re-renders.
- Cursor hover detection uses one delegated listener instead of one listener per element.

**Accessibility and SEO**
- Semantic markup: `<main>`, `<nav aria-label>`, an ordered list for the process steps, `<dl>` for stats, and a `<fieldset>` for payment methods.
- Screen readers get the real text for the split-letter hero title, the animated counters and the client ticker.
- Form fields have `name`, `autocomplete`, `inputMode` and `aria-invalid`, and errors are announced with `role="alert"`.
- Every page sets its own `<title>` and meta description. `index.html` adds Open Graph, Twitter, theme-colour and Schema.org `MarketingAgency` data.
- `prefers-reduced-motion` is respected everywhere: no loader delay, particles, tilt or letter animation, and all content is shown immediately.

## Remaining limitations and items for you

1. **Placeholder phone number.** `+91 00000 00000` came from the original site. Replace it in `src/data/site.js`.
2. **Social links have no URLs.** They were `href="#"` in the original. Add the real profile URLs in `src/data/site.js`. Until then they are shown but marked unavailable.
3. **Forms don’t send anywhere yet** (same as the original): the enquiry, audit and checkout forms validate and show a success message, but nothing is emailed or saved. Connect them to your form service, CRM or email tool in each form’s `handleSubmit`.
4. **Payment is a demo**, as the original page says. Connect Razorpay or Stripe in `src/pages/Payment.jsx`.
5. **Lily (the AI chat) only answers inside Claude.** The original used `window.claude`, which exists only when the page is opened in Claude. On a normal website, Lily shows the same friendly fallback message as before. To make her answer on your live site, set `VITE_CHAT_ENDPOINT` (see `.env.example`) to a small server endpoint that calls an AI API. The front-end support for this is already built in.
6. **The ₹ symbol** isn’t in the Space Grotesk font, so the browser draws it from a system font, just as on the original site.
