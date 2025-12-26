# Dragon Ball Character Search

A lightweight front-end that searches characters from the public Dragon Ball API and renders stat cards (portrait, ki, max ki with bars, gender, affiliation, origin, and description).

## Features
- Search by name (e.g., `Goku`, `Vegeta`) with inline status messaging.
- Cards with two-column layout: portrait left, info right.
- Stat bars for Ki and Max Ki with graceful handling of missing values.
- Gender, affiliation, origin, and description displayed per character.
- Responsive design: stacks on small screens.

## Getting Started
1) Install and run a simple static server (avoids file:// CORS):
```sh
npm install -g serve
serve .
```
   Or use any dev server (e.g., `npx http-server .`).

2) Open the served URL (typically `http://localhost:3000` or `http://localhost:5000`).

3) Type a name and hit **Search**.

## Files
- `index.html` – markup, hero, search UI, card template.
- `styles.css` – layout, theme, stat bars, responsive adjustments.
- `script.js` – fetches API data, renders cards, handles search and loading states.

## API
- Base: `https://dragonball-api.com/api/characters`
- Search by name: `?name=<query>`

## Notes
- Initial state is idle; characters load only after a search.
- The logo is loaded from an external image URL; requires network access.
