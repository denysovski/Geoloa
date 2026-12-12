<p align="center"><img src="docs/logo.png" alt="Geoloa" width="600"></p>

<p align="center">
  A premium website concept for a Czech company that maps, measures and protects groundwater and surface water.
  <br>
  <a href="https://denysovski.github.io/Geoloa/"><b>Live demo</b></a>
</p>

## About

Geoloa is a fictional company from Brno: hydrogeologists, chemists, field technicians and data analysts. Within a few seconds, the website shows who is behind the company, what it does and how to get in touch. This is a portfolio project. The company, people and contacts are made up, while the figures about water quality in Czechia are cited from real sources. The site itself is in Czech.

It is a single page application built with Vite and vanilla JavaScript, with prerendered pages for a fast first load and SEO. Smooth scrolling comes from Lenis, animations from GSAP and IntersectionObserver.

## Desktop showcase

The hero. The Geoloa wordmark rises from behind the hill, and the page appears only once both photo layers have loaded.

![Hero](docs/01-hero.jpg)

Articles open in a dialog over the page, with author, date and sources.

![Article](docs/11-clanek.jpg)

## Mobile

Hero, data cards, the team arranged around the heading, and the full screen menu.

![Mobile](docs/16-mobil.jpg)

## Features

- Prerendered pages: Home, About, News, Contact and four service subpages
- Smooth page transitions without reloads
- Navigation that hides when scrolling down and returns when scrolling up, transparent over the hero photo
- Stacking service cards, counters that start only after their card has appeared
- A map of Czechia from open data with rivers and branch offices
- A topic based contact form, including pollution reporting with a 24/7 line
- Content protection against text copying and image dragging
- Responsive from 360 px, tested at 360, 390, 768, 1024, 1440 and 1920 px
- Accessibility checked with axe-core with zero violations, respects reduced motion

## Colours and type

![Palette](docs/palette.png)

- Paper `#F4F6F3`, Ink `#0E1D1A`, Green `#1E6A4C`, Blue `#18496B`, Deep `#0B2A2B`, Mint `#9FD9B9`
- Hanken Grotesk in weights 300, 400 and 500, self hosted

## Getting started

```
npm install
npm run dev
npm run build
```

The build creates a `dist` folder with prerendered pages, a sitemap, robots.txt and llms.txt. It deploys to GitHub Pages automatically through GitHub Actions.

## Credits

- Photos from Unsplash, the authors are listed on the site under "Autoři fotek" in the footer
- Outline of Czechia from [Natural Earth](https://www.naturalearthdata.com/), rivers from [HydroRIVERS](https://www.hydrosheds.org/products/hydrorivers) (WWF)
- Water quality figures from public reports by ČHMÚ and the Czech Ministry of the Environment, sources are listed with each article

## Built with ProUI

The site follows my playbook [ProUI](https://github.com/denysovski/proui): rules for typography, colour, motion, accessibility and performance.
