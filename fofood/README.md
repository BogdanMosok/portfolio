# Fofood

A responsive bakery and food shop application built from an existing React project and styled to follow its Figma design reference.

In the portfolio repository, this app lives in the `fofood/` subdirectory alongside the existing ChefFest project.

## Features

- Home and About pages, plus Menu, product details, Blog, article details, Favorites, Cart, and Contact routes.
- Responsive navigation and layouts for desktop, tablet, and mobile screens.
- Product category filtering, product detail views, favorites, and a cart with quantity controls. Cart and favorites are saved in browser local storage.
- GSAP entrances, scroll reveals, subtle hover motion, smooth anchor scrolling, and a Flip transition for menu filtering. Animations respect `prefers-reduced-motion`.
- Forms validate input but do not submit data: newsletter, contact messaging, coupon validation, and checkout have no connected service.

## Stack

- React 19 and TypeScript
- Vite
- Sass/SCSS
- React Router
- GSAP with `@gsap/react`, ScrollTrigger, ScrollToPlugin, and Flip
- Oxlint

## Requirements

Use Node.js `^20.19.0` or `>=22.12.0` with npm.

## Development

```bash
cd fofood
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## Build and checks

```bash
npm run build
npm run lint
npm test
npm run preview
```

The production output is generated in `dist/`; it is excluded from Git.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/menu` | Menu |
| `/menu/:id` | Product details |
| `/blog` | Blog |
| `/blog/:id` | Article details |
| `/favorites` | Favorites |
| `/cart` | Cart |
| `/contact` | Contact |

No environment variables are required. No backend or external API is configured.
