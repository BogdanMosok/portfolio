# ChefFest — Restaurant Website

[🇬🇧 English](#english) | [🇵🇱 Wersja polska](#wersja-polska)

## English

ChefFest is a responsive, single-page restaurant website built with React. It presents the restaurant, its menu, customer reviews, and location in one place.

### Features

- Responsive restaurant landing page.
- Menu category tabs and dish cards with photos and prices.
- About, achievements, franchise, reviews, support, and location sections.
- Embedded restaurant video and Google Maps view.
- Shared React components and SCSS styling.

> This is a front-end portfolio project. Ordering, newsletter, and franchise calls to action are not connected to a backend service.

### Tech stack

- React 19
- Vite 7
- Sass / SCSS
- React Icons
- ESLint

### Project structure

```text
.
├── public/
│   └── fonts/              # Inter font files
├── src/
│   ├── assets/             # Food photography, logos, and icons
│   ├── components/         # Header, navigation, cards, buttons, and footer
│   ├── pages/              # Restaurant landing-page sections
│   └── styles/
│       ├── blocks/         # Shared SCSS foundations
│       ├── main.scss       # SCSS entry point
│       └── main.css        # Compiled stylesheet used by the app
├── index.html
├── package.json
└── vite.config.js
```

### Getting started

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` and npm.

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

When editing styles, run the Sass watcher in another terminal:

```bash
npm run sass-watch
```

### Build and lint

```bash
npm run build
npm run preview
npm run lint
```

The production build is generated in `dist/`. The build compiles the SCSS entry point before bundling with Vite.

### Deployment

The project can be deployed to Netlify with build command `npm run build` and publish directory `dist`. The Vite base path is relative (`./`) for static hosting. Configure these values in Netlify site settings; this repository does not include a Netlify configuration file.

### Author

[Bohdan Moskovchenko on GitHub](https://github.com/BogdanMosok)

## Wersja polska

ChefFest to responsywna, jednostronicowa strona restauracji zbudowana w React. Prezentuje restaurację, menu, opinie klientów i lokalizację.

### Funkcje

- Responsywny układ strony restauracji.
- Kategorie menu oraz karty dań ze zdjęciami i cenami.
- Sekcje: o restauracji, osiągnięcia, franczyza, opinie, wsparcie i lokalizacja.
- Osadzone wideo oraz mapa Google Maps.
- Współdzielone komponenty React i style SCSS.

> To projekt portfolio po stronie frontendu. Zamówienia, newsletter i formularz franczyzowy nie są połączone z backendem.

### Technologie

React 19 · Vite 7 · Sass / SCSS · React Icons · ESLint

### Uruchomienie

Wymagany jest Node.js `^20.19.0` lub `>=22.12.0` oraz npm.

```bash
npm ci
npm run dev
```

### Budowanie i wdrożenie

```bash
npm run build
npm run preview
npm run lint
```

Wynik produkcyjny trafia do `dist/`. W Netlify ustaw komendę budowania `npm run build` i katalog publikacji `dist`.

### Autor

[Bohdan Moskovchenko na GitHub](https://github.com/BogdanMosok)
