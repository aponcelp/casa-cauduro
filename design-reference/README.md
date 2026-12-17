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
⚠ CORRECTION: an earlier version of this README wrongly said 1a was discarded and mapped 3a to "/". **1a is the Home and must be "/"**.
- **1a → `/` (Home)**: hero with crossfading artwork (title "Rafael Cauduro", kicker "Artista y muralista mexicano · 1950–2022"), intro paragraphs + stats, "De su obra" 4-tile grid, Casa Cauduro feature, En cartelera, footer.
- **3a → `/obra`**: "Obra y técnica" landing — La Obra 6-category grid, Visita la Obra (Casa feature + 3 public murals), En cartelera.
- **3b–3g → `/obra/murales`, `/obra/gran-formato`, `/obra/vidrio`, `/obra/dibujo`, `/obra/giclees`, `/obra/escultorico`** (one canvas option each, in that order).
- **2a → `/autor`**: intro → Hiperrealismo / El paso del tiempo + 5-image row → Biografía (partial timeline + note) → Casa Cauduro feature (full width) → En cartelera (full width, link to /cartelera).
- **4a → `/casa`**: hero crossfade, intro "La casa donde Cauduro vivió y creó", info strip, booking flow (1 fecha+horario → 2 personas, price per person + total → 3 datos y pago → confirmación; required T&C checkbox with warning), gallery "El espacio" (labelled photos, no links).
- **5a → `/tienda`**: obra originals ("Solicitar costo", no prices), filters Todas · Serie Prótesis · Serie Trenes · Obra gráfica · Tienda física; works 3 per row with lightbox; "Tienda física · Casa Cauduro" merch block at bottom (5 per row, each category full width); cart + checkout (envío / recoger).
- **6a → `/contacto`**: 400px hero with crossfading artwork and title over it; two columns: form + direct contacts (featured phone/WhatsApp block with call + WhatsApp buttons, emails, address) and map.
- **7a → `/terminos`** · **8a → `/cartelera`** (Desafiando la realidad + Tzompantli; past exhibitions hidden).

Discarded explorations (do not build): 1b, 1c, 2b and any other option not listed above.

## Exact visual rules (port the CSS, don't approximate)
- **Logo**: `logo-cauduro-t.png`, `height:52px; width:auto` — never stretch or crop. Nav padding 26px 44px, bottom border rgba(33,29,25,.14).
- **Hero image transitions**: pure CSS crossfade. All slides stacked (`position:absolute; inset:0`), each `opacity:0` with `animation: phrcycle 18s infinite` and delays 0s / 6s / 12s; keyframes `0%{opacity:0} 4%{opacity:1} 30%{opacity:1} 36%{opacity:0} 100%{opacity:0}`. Variants .cyc2 (12s, 2 slides), .cyc6 (36s), .cyc8 (48s) — copy them from the source CSS. No slide/zoom/JS carousel effects.
- Hero overlay gradients and text-shadow: copy `.r-hero::after` and `.r-hcap` rules verbatim.
- Copy the whole `<style>` block from the source (lines ~293–808) as the site's global CSS and reuse the class names; that is the fastest way to match 1:1.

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
