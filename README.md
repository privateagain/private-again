# PRIVATE AGAIN — Digital Separation Checklist

A private, browser-based checklist for reviewing shared accounts, location settings, and digital access after a breakup, separation, or major life change.

No account required. Nothing is stored. Close the tab and leave no trace.

> **Privacy first:** No user data is collected, stored, or transmitted. Built for local-only execution.

---

## What it is

PRIVATE AGAIN is a single-page web app that guides users through the most commonly overlooked digital tasks after separation — shared passwords, location sharing, connected devices, family accounts, and finances.

The product insight is the privacy architecture: every existing tool in this space requires an account or stores data. For someone navigating a sensitive personal situation, that's a real risk. This tool runs entirely in the browser, stores nothing, and disappears when the tab closes.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 19 |
| Build tool | Vite |
| Styling | Tailwind CSS v3 |
| Fonts | DM Sans + DM Mono (Google Fonts) |
| Backend | None — intentional |
| Database | None — intentional |

---

## Privacy architecture

- All state (checked items, open sections) lives in React's `useState` — it exists only in memory and is gone when the tab closes
- No `localStorage` or `sessionStorage` writes during normal use
- The exit button clears any residual browser storage before redirecting
- A `pageshow` listener catches browser back/forward cache restores and redirects immediately, preventing the user from navigating back to the page
- `window.location.replace()` is used instead of `window.location.href` so the page is removed from browser history on exit
- `noindex, nofollow` and `no-referrer` meta tags are set in `index.html`

---

## Project structure

```
src/
├── App.jsx                  # Top-level layout and state
├── data/
│   └── checklist.js         # All content lives here — sections, items, help text
├── components/
│   ├── CheckItem.jsx        # Individual checklist item with inline [?] help
│   ├── SectionCard.jsx      # Collapsible section with SVG circular progress ring
│   ├── ProgressBar.jsx      # Global progress bar across all items
│   └── ExitButton.jsx       # Fixed exit button with bfcache protection
└── index.css                # Tailwind imports + custom checkbox styles
```

**To update content** — edit `src/data/checklist.js` only. No component code needs to change.

---

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Deploying

### Netlify

1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

### Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Add new project → Import from Git
3. Vercel detects Vite automatically — no configuration needed
4. Deploy

Both platforms auto-deploy on every push to `main`.

---

## Checklist structure

The checklist is divided into 4 sections:

| Section | Focus | Items |
|---|---|---|
| 1 — Your accounts | Email, passwords, shared accounts | 9 |
| 2 — Your devices | Apps, trackers, biometrics, browser | 6 |
| 3 — Your location & presence | Find My, Google Maps, social media | 6 |
| 4 — Your practical life | Finances, mail, subscriptions, smart home | 10 |

Each item has optional inline help text (the `[?]` button) — hidden by default, one or two sentences, practical and non-technical.

---

## Disclaimer

This checklist provides general digital privacy information and may not apply to every situation. It is not legal, financial, or psychological advice.
