# PRIVATE AGAIN — Digital Separation Checklist

A private, browser-based checklist for reviewing shared accounts, location settings, and digital access after a breakup, separation, or major life change.

No account required. Nothing is stored. Close the tab and leave no trace.

> **Privacy first:** No user data is collected, stored, or transmitted. Built for local-only execution.

---

## What it is

PRIVATE AGAIN guides users through the most commonly overlooked digital tasks after separation — shared passwords, location sharing, connected devices, family accounts, and finances.

The core insight is the privacy architecture: every existing tool in this space requires an account or stores data. For someone navigating a sensitive personal situation, that's a real risk. PRIVATE AGAIN runs entirely in the browser, stores nothing, and disappears when the tab closes.

---

## Who it's for

Someone who has recently separated or is navigating a major life change and needs a calm, structured way to review their digital exposure — without creating an account, leaving a data trail, or downloading anything.

---

## Privacy architecture

- No backend, no database, no analytics
- All state exists only in browser memory and is gone when the tab closes
- No `localStorage` or `sessionStorage` writes
- Exit button clears residual storage and removes the page from browser history
- `noindex`, `nofollow`, and `no-referrer` meta tags prevent indexing and referrer leakage

---

## Checklist structure

| Section | Focus | Items |
|---|---|---|
| 1 — Your accounts | Email, passwords, shared accounts | 9 |
| 2 — Your devices | Apps, trackers, biometrics, browser | 6 |
| 3 — Your location & presence | Find My, Google Maps, social media | 6 |
| 4 — Your practical life | Finances, mail, subscriptions, smart home | 10 |

Each item has optional inline help text — hidden by default, one or two sentences, practical and non-technical.

---

## Tech stack

- **React 19** + **Vite** — no backend, no router, no state library
- **Tailwind CSS v3** — utility-first styling
- **No dependencies** beyond the above

---

## Running locally

```bash
npm install
npm run dev
```

---

## Disclaimer

This checklist provides general digital privacy information and may not apply to every situation. It is not legal, financial, or psychological advice.
