# Expenses

A simple, black & white expense tracker. React + Vite, installable as a PWA, works offline. All data stays on your device (localStorage) — no account, no server.

## Features

- Add / edit / delete expenses with amount, category, note and date
- Monthly view with previous/next navigation
- This-month total, today's total and entry count
- Category breakdown bars
- Dark mode (follows your system)
- Installable PWA with offline support

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, etc.).
On your phone, open the site and choose **Add to Home Screen** to install it.

## Customise

- **Currency** — change `CURRENCY` in [src/lib/format.js](src/lib/format.js)
- **Categories** — edit the list in [src/lib/categories.js](src/lib/categories.js)

## Project layout

```
src/
  App.jsx                 app shell + month logic
  hooks/useExpenses.js    state + localStorage persistence
  lib/format.js           money & date helpers
  lib/categories.js       category definitions
  components/             Summary, Breakdown, ExpenseList, ExpenseSheet
```
# basic-expence-tracker
