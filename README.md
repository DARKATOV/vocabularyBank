<h1 align="center">Palabras del día</h1>

<p align="center">
  One word a day from six vocabularies (English, Unix terminal, Git, JavaScript, HTML and computing), each with its meaning in Spanish.<br>
  <a href="https://darkatov.github.io/vocabularyBank/"><strong>Live demo »</strong></a>
</p>

<p align="center">
  <a href="https://github.com/DARKATOV/vocabularyBank/actions/workflows/ci.yml"><img src="https://github.com/DARKATOV/vocabularyBank/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/dependencies-0-2ea44f" alt="No dependencies">
  <img src="https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=000" alt="ES modules">
</p>

<p align="center">
  <img src="docs/cards-dark.webp" width="640" alt="Six vocabulary cards with today's words">
  <img src="docs/mobile-light.webp" width="200" alt="Light theme on a phone">
</p>

## Features

- **A stable word of the day** per vocabulary: it is picked from a hash of the date, so it is the same all day and for everyone.
- **Meanings and examples** in Spanish, revealed on demand.
- **Practice mode** ("Otra palabra") and **progress**: mark words as learned and see how many you know per vocabulary, saved in your browser.
- **Terminal version**: `node cli.js` prints today's words, like the first version did.
- Responsive, accessible, light and dark themes, no dependencies.

## How it works

```text
src/
├── vocabularies.js  The words, meanings and examples
├── daily.js         FNV-1a hash of "date:vocabulary" → today's index; another word without repeats
├── progress.js      Learned words in localStorage (safe when storage is blocked)
└── main.js          Cards UI
cli.js               Terminal version
```

## Development

```bash
npm install
npm start          # http://localhost:8080
npm run today      # today's words in the terminal
npm run lint
npm test           # node:test
npm run test:e2e   # Playwright on desktop and mobile
```

## History

Started in 2022 as a console script that printed a random word from each list on every run (with a few typos). In 2026 it became a small web app with meanings, a stable daily pick, progress tracking and tests.

---

Made by **Ato Pérez** · [atoperez.dev](https://atoperez.dev) · [Ato Labs](https://atolabsofficial.com)
