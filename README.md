<h1 align="center">Bohdan Moskovchenko</h1>

<p align="center">Frontend Developer · Aspiring Full-Stack Developer</p>
<p align="center">Gdańsk, Poland</p>

I am a Computer Science engineering student at WSB Merito University, interested in building clear, responsive web applications. I work mainly with modern frontend tools and am growing my experience with APIs, backend development, and databases through personal projects.

## Portfolio website

The root of `main` contains the English and Polish portfolio. The project branches listed below are independent. The HTML generator uses only the Python standard library. The deployed site uses static HTML, CSS, JavaScript and local assets. It runs without a server-side runtime, account, API keys, Node.js or external fonts.

### Local development

Use Python 3.12 or newer. From the repository root, run the following commands. On Windows, use `py -3.12` in place of `python` if needed.

```sh
python build.py
python check.py
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the English site](http://localhost:8000/) or [the Polish site](http://localhost:8000/pl/). Rerun the build after editing. Serve the site at the domain root. Opening HTML from disk will break root-relative links. The simple local server has its own error response, so visit [/404.html](http://localhost:8000/404.html) to preview the custom error page.

### Source and deployment

- `build.py` contains the page templates, translations, project data, navigation and generated SEO metadata.
- `assets/` contains the styles, scripts, favicon, screenshots, Inter font with its license and the two public PDF resumes. Both resumes include contact details.
- `DESIGN.md` records the original design reference. It is not served by the site.
- `dist/` is regenerated on every build. Never edit it directly. The build creates 26 localized pages, a bilingual 404 page, robots.txt and sitemap.xml.
- `check.py` verifies internal links, local files, page count, language metadata, PDF signatures and the sitemap. It lists external links for separate review.
- `netlify.toml` defines the production build and headers. No additional packages, dependency lockfiles or private settings are required.

In Netlify, select **Add new project → Import an existing project → GitHub**. Authorize access to **BogdanMosok/portfolio**, select **main** as the production branch, leave the base directory empty and use **python build.py && python check.py** with publish directory **dist**. Leave dependency installation at its default. Deploy the project and verify both languages, downloads and an unknown path over HTTPS. Keep continuous deployment enabled. Disable branch deploys for unrelated project branches and disable deploy previews if those branches should never be built.

Netlify provides `URL` for the canonical origin. Set optional `SITE_URL` to an HTTPS origin without a path only to override it, for example on another host. Rebuild if the primary domain changes. Real page directories support direct links. There is no single-page rewrite. Netlify serves the root `404.html` on unknown paths.


## Technology stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,ts,react,sass,tailwind,vite,python,django,postgres,git,github,vscode,figma,netlify&perline=8" alt="HTML, CSS, JavaScript, TypeScript, React, Sass, Tailwind CSS, Vite, Python, Django, PostgreSQL, Git, GitHub, VS Code, Figma, and Netlify" />
</p>

**Frontend** · HTML5 · CSS3 · JavaScript · TypeScript · React · Sass / SCSS · Tailwind CSS · Vite

**Backend & data** · Python · Django · Django REST Framework · REST APIs · PostgreSQL · SQL

**Tools** · Git · GitHub · VS Code · Netlify · Figma

## Featured projects

### ChefFest

A responsive restaurant website focused on menu discovery, restaurant details, and customer reviews.

**Tech:** React 19 · Vite 7 · Sass / SCSS

[Source code](https://github.com/BogdanMosok/portfolio/tree/cheffest-project)
[Live demo](https://cheffproject.netlify.app/)

### Fofood

A responsive bakery and food shop application with product categories, product details, cart and favorites state, and GSAP motion.

**Tech:** React 19 · TypeScript · Vite 8 · Sass / SCSS · React Router · GSAP

[Source code](https://github.com/BogdanMosok/portfolio/tree/Fofood)
[Live demo](https://fofoodproject.netlify.app/)

### Bistroblis

A responsive restaurant website with home, about, menu, gallery, and contact sections.

**Tech:** React 19 · Vite 8 · Sass / SCSS · React Router

[Source code](https://github.com/BogdanMosok/portfolio/tree/bistroblis)


### Recidiviz Project

A single-page site presenting criminal justice reform and recidivism reduction initiatives, with sections for programs, partnerships, press, and locations.

**Tech:** React 19 · Vite 8 · Sass / SCSS · ESLint

[Source code](https://github.com/BogdanMosok/portfolio/tree/Recidiviz-project)
[Live demo](https://recidiviz.netlify.app/)

### GreenShop

A full-stack e-commerce application for indoor plants and gardening products, connecting a React storefront to a Django REST API and PostgreSQL.

**Status:** Active development

**Tech:** React 19 · TypeScript · Vite 8 · Sass / SCSS · Python · Django · Django REST Framework · PostgreSQL

[Source code](https://github.com/BogdanMosok/portfolio/tree/full-stack-greenshop-project)

### Xtragleam

A responsive skincare landing page with a product showcase, mobile navigation, and GSAP animations.

**Tech:** React 19 · TypeScript · Vite 8 · Sass / SCSS · GSAP

[Source code](https://github.com/BogdanMosok/portfolio/tree/xtragleam)
[Live demo](https://xtragleam1.netlify.app/)

## Education

**WSB Merito University** — Computer Science (Engineering Degree)

## Contact

[GitHub profile](https://github.com/BogdanMosok)
