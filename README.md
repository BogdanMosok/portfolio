# ChefFest

**A responsive restaurant website focused on menu discovery, restaurant details, and customer reviews.** ChefFest is a front-end portfolio project built with React and Vite.

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)](https://vite.dev/)

## Features

- Responsive restaurant landing page with reusable React components.
- Menu cards with category filtering and dish imagery.
- Restaurant story, achievements, franchise information, and customer reviews.
- Embedded video and Google Maps location.
- Inter typography and SCSS-based component and page styles.

> This repository contains the front-end interface. Newsletter, ordering, and franchise calls to action are presentation elements; no submission or checkout API is connected.

## Tech stack

- React 19
- Vite 7
- Sass / SCSS
- React Icons
- ESLint 9

## Project structure

```text
.
├── public/
│   └── fonts/              # Inter font files copied as static assets
├── src/
│   ├── assets/             # Restaurant photography, icons, and logos
│   ├── components/         # Header, navigation, menu cards, buttons, footer
│   ├── pages/              # Landing-page sections
│   └── styles/
│       ├── blocks/         # Shared SCSS foundations
│       ├── main.scss       # SCSS entry point
│       └── main.css        # Compiled stylesheet used by the app
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## Getting started

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

When editing styles, run the Sass watcher in a second terminal:

```bash
npm run sass-watch
```

### Build and preview

```bash
npm run build
npm run preview
```

The production site is written to `dist/`. The build compiles `src/styles/main.scss` before Vite bundles the app.

### Lint

```bash
npm run lint
```

## Deployment

The project is suitable for Netlify. Set the build command to `npm run build` and the publish directory to `dist`. The repository does not include a Netlify-specific configuration file; configure these values in the Netlify site settings if needed.

## Screenshots

No screenshots are currently included in the repository.

## Author

[Bogdan Mosok on GitHub](https://github.com/BogdanMosok)
