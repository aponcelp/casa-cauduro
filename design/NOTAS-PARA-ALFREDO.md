# Rediseño del sitio — notas para Alfredo

Elena decidió que la implementación del diseño la hagas tú desde Cursor. Esta rama (`design-update`) ya trae dos cosas:

1. **La revisión de textos aplicada** en `content/` y `lib/i18n/` (commit `b4e424b`). Ver la lista abajo.
2. **El paquete del diseño** en `design/handoff/`: la referencia HTML, `support.js`, `i18n-en.js`, el README del handoff, `Revisión de textos.md` y el prompt original.

Las imágenes **no** están aquí. Están en la carpeta de Google Drive que compartió Elena (pídele el enlace).

## Ver la referencia

`Home Cauduro.dc.html` carga React y Babel desde unpkg y espera una carpeta `assets/` al lado:

```bash
cd design/handoff
npx serve .
```

Abre `Home Cauduro.dc.html`. Cada página es un bloque con un id (3a, 2a, 4a…). El andamiaje del lienzo (`.dv-turn`, `.dv-opt`, las etiquetas "3a") **no se publica**.

## Decisiones que ya tomó Elena

| Tema | Decisión |
| --- | --- |
| Reserva de visitas (4a) | **Mantener Stripe → Cal.com → Supabase**, solo cambiar el estilo para que se vea como el diseño. No se construye el selector propio de fecha, hora y personas del diseño. |
| Rutas | Las del diseño, **con redirecciones**: `/autor` (antes `/biografia`) y `/casa` como página de visita (antes `/visita`). Las URLs viejas redirigen para que no se rompan los enlaces. |
| Tienda (5a) | Es tuya, aparte (carrito, entrega o recolección). |
| Revisión de textos | Ya aplicada en lo que existía. Falta aplicarla al texto nuevo que venga del diseño. |

## Lo que encontré en la referencia

- **3b–3g no son exploraciones descartadas**, aunque el README del handoff lo diga. El menú y el footer de 3a enlazan a ellas: son las páginas de cada categoría de Obra (Murales, Gran formato, Vidrio, Dibujo, Giclées, Escultórico). Encajan como `/obra/[categoria]`.
- 3a es Home + índice de Obra: hero "Obra y técnica", 6 mosaicos de categoría con imágenes que rotan, "Visita la Obra" (Casa Cauduro, Edificio Cauduro, SCJN, Metro Insurgentes), "En cartelera" y el footer.
- Toda la lógica y los datos (series de óleo, vidrio, dibujo, giclées, escultura, cronología, pósters) están en la clase `Component` al final del HTML (`renderVals`). El CSS de la marca empieza en el bloque `.r{…}`, cerca de la línea 293.
- **Tokens:** ink `#211d19`, panel `#36302a`, ladrillo `#A6301F` / `#84271a`, papel `#f5f2ec` / `#ebe6dd`. Tipos: Spectral + Jost. El fondo beige `#e7e3dc` del README del repo es del sitio anterior.
- **Idioma:** el diseño traduce el DOM en el navegador con `i18n-en.js`. El repo ya usa rutas `/en/…`. Sugerencia: usar el diccionario `EN` del handoff como tabla de traducción al renderizar, para que `/en` salga en inglés desde el servidor (mejor para Google). Ojo: varias entradas de `i18n-en.js` siguen con "the maestro" y con el texto viejo, así que hay que actualizarlas junto con la revisión de textos.
- **Imágenes:** `public/media/` ya tiene unas 90 de las ~130 que usa el diseño, con nombres distintos (`assets/casa-img/sala1.jpg` → `/media/casa_img_sala1.jpg`). Faltan, y están en el Drive:
  - `condominio/*-bk.png` (13 murales del Edificio Cauduro)
  - `escultura/`: `p1a`–`p4r` (penitentes), `martir-detalle-1/2`, `tzompantli-detalle-2`
  - `scjn/introito.jpg`, `scjn/tortura.jpg`, `metro/londres-detalle.jpg`, `expo/tzompantli.png`
  - `posters/*` (16; algunos pesan 9–19 MB y hay que optimizarlos antes de subirlos; AGENTS.md pide tamaño web)
  - Usar las versiones optimizadas, no las `src-*`.

## Revisión de textos ya aplicada (commit `b4e424b`)

- "el maestro" → "Rafael Cauduro" en las 38 fichas de `content/casa/`, en `visita.mdx` y en `lib/i18n/`.
- Bio y home: el párrafo "más de cincuenta años…" y el de "inconfundible" ahora son «La realidad siempre es dudosa» y la bio con fechas.
- "Artista y muralista" → "Pintor y muralista".
- "Obras más emblemáticas" → "obras como los paneles del mural *Condominio*".

**Sin tocar a propósito:**

- `content/tienda/` y `tienda.intro`, que todavía dicen "obra del maestro". Es tu parte.
- El título de obra "Serie discapacitados".
- "1950–2022" y "sus últimos años", que están pendientes de confirmar con la familia (ver el final de `Revisión de textos.md`).

## Otros

- `npx tsc --noEmit` marca `Cannot find name 'LayoutProps'` en `app/layout.tsx`. Viene de antes de esta rama: son tipos que genera `next build`.
- El PR debe ir a `main` con un resumen, para que lo revisen antes de hacer merge.
