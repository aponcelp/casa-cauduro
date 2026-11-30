# Handoff: Sitio web Casa Estudio Rafael Cauduro

Repo: https://github.com/aponcelp/casa-cauduro (deploys to Vercel on merge)

## Overview
Website for Casa Estudio Rafael Cauduro. It covers the artist, his work, guided visits to the house in Cuernavaca, the shop, exhibitions and contact. The site is in Spanish, with an optional English version.

## About the design files
`source/Home Cauduro.dc.html` is a **high-fidelity HTML design reference**, not production code. It's a single design canvas holding every page side by side. Recreate each page in the repo's existing stack and patterns (check the repo's framework first). If the repo is plain HTML/CSS, the markup and CSS can be ported almost directly.

To view the reference, serve the `source/` folder (`npx serve source`) and open `Home Cauduro.dc.html`. It needs `support.js` and `i18n-en.js` next to it, plus `assets/`.

## Fidelity
High fidelity. Match the colors, type, spacing, copy and images exactly. The canvas scaffolding (`.dv-turn`, `.dv-opt`, the numbered badges and labels like "2a") belongs to the design tool. **Do not ship it.**

## Pages (canvas id → route)
Build the canvas ids below. Ids not listed (1a–1c, 2b, 3b, etc.) are discarded explorations.
- **3a → `/` (Home + Obra)**: hero, intro to the artist, visit, work by category (Murales, Óleo, Vidrio, Escultura, Dibujo, Giclée…), cartelera preview, 5-item menu.
- **2a → `/autor`**: biography. Order: intro, then the **Hiperrealismo / El paso del tiempo** block, then Biografía (partial timeline with a note), articles and interviews. The bottom has **Casa Cauduro** (full-width feature) and **En cartelera** (full width, poster + text, link to `/cartelera`).
- **4a → `/casa`**: Casa Cauduro visit page with a booking flow: date, time, number of people, payment step, and a terms checkbox linking to 7a.
- **5a → `/tienda`**: original works plus merchandise. Filters include "Tienda física". Works show 3 per row. Merchandise sits at the bottom, 5 per row, each category full width. Has a cart and checkout with delivery/pickup.
- **6a → `/contacto`**
- **7a → `/terminos`**: booking terms and conditions.
- **8a → `/cartelera`**: current exhibitions:
  - *Desafiando la realidad*, MAQRO Querétaro, 18 Sep 2026 – 17 Jan 2027.
  - *Tzompantlis*, Tetetlán, 5 Nov 2026 – 28 Feb 2027. The description is provisional until the family sends the official text.

  The "Exposiciones anteriores" data stays in the source but is hidden. Keep it hidden.

## Interactions and state
See the `Component` class at the bottom of the source file. The `state` object holds: people, day, time, shop tab, category, checkout, delivery, authorTab, obraTab, galMore, tcOk/tcWarn, payOpen and lang.
- Tabs on Obra and Autor, a lightbox for artworks (Esc closes it, arrow keys navigate), image carousels on timers.
- Booking: the terms checkbox must be ticked before paying, otherwise a warning shows.
- Language: an ES/EN toggle, saved in `localStorage` under `cauduro-lang`. The English strings are in `i18n-en.js` (`EN` is a dictionary, `RX` holds regex replacements).

## Design tokens (brand used on 2a–8a)
- Ink `#211d19`, panel `#36302a`, brick `#A6301F`, brick-dark `#84271a`
- Paper `#f5f2ec`, paper-2 `#ebe6dd`, lines `rgba(33,29,25,.14)`
- Type: **Spectral** (serif headings) + **Jost** (UI and body), from Google Fonts.
- Exact sizes and spacing are in the CSS starting at the `.r{…}` block (around line 293 of the source).

## Copy
`Revisión de textos.md` holds the agreed text rules:
- No "el maestro".
- No superlatives without a source.
- Say "técnicas mixtas".
- Say "personas con discapacidad".

## Assets
- `source/assets/` holds the real photos, posters, logos and artworks.
- `*/src/` subfolders and `src-*` files are originals; use the optimized versions.
- Logos are `logo-cauduro*.png`.
- The Tzompantlis poster is `expo/tzompantli.png`.
