# Correcciones · casa-cauduro.vercel.app vs. diseño (Home Cauduro.dc.html)

## 0. Lo más grave (visto en las capturas de Elena)
1. **Falta la Home completa.** La dirección principal "/" muestra la página "Obra y técnica" (3a). Debe mostrar la Home (1a): hero "Rafael Cauduro · Artista y muralista mexicano", intro con cifras, "De su obra", Casa Cauduro, En cartelera. "Obra y técnica" va en /obra y el menú OBRA debe apuntar ahí. (El README anterior tenía este error; ya está corregido.)
2. **Transiciones entre imágenes:** deben ser un fundido suave en CSS, sin deslizamientos, zoom ni carrusel. Cada imagen dura 6 s, entra en 0.7 s y se desvanece igual. Hay que copiar exactamente las reglas `.cyc` y `@keyframes phrcycle` del diseño.
3. **Logo:** debe medir 52 px de alto con el ancho automático, sin estirarse. Hay que revisar que se use `logo-cauduro-t.png`, el mismo archivo del diseño.
4. **Contacto:** solo tiene el formulario sobre fondo liso. Al diseño le faltan:
   - el hero de 400 px con imagen y el título encima;
   - la columna de contacto directo: bloque destacado de teléfono y WhatsApp con botones Llamar / WhatsApp, correos y dirección;
   - el mapa;
   - el texto de entrada del diseño: "Para colaboraciones, dudas o adquirir obra. Escríbenos y pronto estaremos en contacto contigo."
5. **Visitas guiadas (/casa):** el bloque para agendar es un cuadro de "pagar primero" con el texto "Agenda tu visita guiada" en un recuadro punteado vacío. Hay que reemplazarlo por el flujo del diseño (ver punto 3.4).
6. **Murales:** la galería del Edificio Cauduro debe usar la cuadrícula `.cd-gal` del diseño, con imágenes alineadas del mismo tamaño y su pie de foto. Hoy las imágenes salen de tamaños y alturas dispares.
7. **Tienda:** desapareció el merch (ver sección 1).


Revisión: 30 nov 2026. Se comparó el contenido y la estructura de cada página publicada contra el diseño. Para revisar colores, tipografías y espaciados hacen falta capturas de pantalla del sitio.

## 1. Tienda (/tienda) — la página con más diferencias
1. **Texto de entrada:**
   - Quitar "objetos con la obra del maestro", porque la guía de textos pide no usar "el maestro".
   - Quitar "Comprar abre Stripe Checkout", que es una nota técnica.
   - Poner el texto del diseño: "Cada obra original se cotiza de forma individual. Disponible en diferentes escalas. Escríbenos para conocer precio y disponibilidad…"
2. **Precios:** el sitio muestra un precio en MXN en cada pieza. En el diseño las obras no tienen precio y llevan el botón **"Solicitar costo"**, que abre un correo a tienda@cauduro.com.
3. **Nombres de las obras:** se ven sin acentos ni formato, como si fueran nombres de archivo ("Cabeza buho", "Protesis blusa", "Cadaver perro", "Trenes vagon rojo", "Autorretrato el cauduro"). En el diseño van así: "Cabeza de búho", "Prótesis…", "Cadáver de perro", "Autorretrato «El Cauduro»". Falta también la serie de cada pieza encima del título.
4. **Filtros:** faltan los botones Todas · Serie Prótesis · Serie Trenes · Obra gráfica · **Tienda física**.
5. **Acomodo:** el sitio es una lista simple. El diseño pone las obras 3 por fila y al hacer clic se abre la imagen en grande.
6. **Sección "Tienda física · Casa Cauduro":** falta completa. Lleva:
   - Título "En nuestra tienda física podrás encontrar nuestros productos".
   - Bolsas tote, libretas, imanes y postales, 5 por fila y una categoría por renglón a todo lo ancho.
   - Liga "Agenda tu visita →".
7. **Carrito y pago:** falta el carrito con la opción de envío o recoger en la casa.

## 2. Cartelera (/cartelera)
1. **Falta la exposición Tzompantli** en Tetetlán:
   - Cartel: `expo/tzompantli.png`.
   - Fechas: oct 2026 – ene 2027, inauguración jueves 5 nov a las 19:00 h.
   - Horario: dom – mié 6:45 – 23:45 h · jue – sáb 6:45 – 00:45 h.
   - Sede: Av. de las Fuentes 180-B, Jardines del Pedregal, CDMX.
2. **Fechas:** se ven en formato técnico ("2026-09-18 · 2027-01-17"). Deben decir "18 sep 2026 – 17 ene 2027".
3. **Formato de cada exposición:** el sitio solo pone una línea con liga. El diseño muestra el cartel grande junto al texto, con la etiqueta "Exposición en curso" y los datos de fechas, horario y sede.
4. **Encabezado:**
   - El título debe ser "Cartelera", no "En cartelera".
   - Quitar el subtítulo "Exposiciones y fechas.".
   - Agregar la ruta de navegación "Inicio · Visita · Cartelera".
5. **Exposiciones anteriores:** siguen ocultas en el sitio, igual que en el diseño. Está bien así.

## 3. Casa Cauduro (/casa)
1. **Título de la introducción:** debe ser "La casa donde Cauduro vivió y creó", no "Casa Cauduro".
2. **Primer párrafo:** debe decir "…sus últimos años y, **a la vez**, el taller…". Además, *Condominio* va en cursivas.
3. **Galería "El espacio":** los recuadros aparecen como ligas vacías, sin foto ni nombre. En el diseño son fotos con su nombre (Entrada, Estudio, Biblioteca, etc.) y no llevan a otras páginas.
4. **Flujo para reservar.** El sitio pide pagar primero ("El pago en línea desbloquea el calendario"). El diseño va en este orden:
   1. Fecha y horario.
   2. Número de personas, con precio por persona, y el total.
   3. Datos y pago.
   4. Confirmación.
5. **Términos:** en el diseño hay que marcar una casilla de aceptación antes de pagar, y si no se marca aparece un aviso. El sitio solo dice "Al continuar aceptas…".
6. **Precio:** el sitio muestra un precio fijo de MXN 500 y deja vacío el bloque "Precio de la visita". En el diseño el precio es por persona y el total cambia según el número de visitantes.
7. **Cita:** el título del libro dice "Aquí *estubo* Cauduro" tanto en el sitio como en el diseño. Hay que confirmar si así se escribe el título original; si no, debe ser "estuvo".

## 4. Autor (/autor)
1. **Encabezado:** confirmar que el carrusel de imágenes aparezca detrás del título "Rafael Cauduro".
2. **Orden:** intro → Hiperrealismo / El paso del tiempo → Biografía. Coincide con el diseño.
3. **Texto de Casa Cauduro:** el diseño cambió el final a "…los jardines y la casa de Rafael Cauduro". El sitio dice "…y las áreas de obra".
4. **Acomodo inferior:** "Casa Cauduro" y "En cartelera" van a todo lo ancho, uno debajo del otro. Hay que verificarlo visualmente.

## 5. Obra (/ y /obra/*)
1. **En cartelera dentro de las páginas de obra:** en Vidrio el texto se recortó a "Exposición en curso en el MAQRO, Querétaro.". Debe ir el texto completo, el mismo de la página de inicio.
2. **Hiperrealismo:** ya no debe aparecer en Obra porque se pasó a Autor. En el sitio no aparece, así que está bien.
3. **Revisar también** murales, gran formato, dibujo, giclées y escultórico. Esta revisión no las abrió todas.

## 6. En todo el sitio
1. **Pie de página:** faltan las ligas "Términos y condiciones" y "Aviso de privacidad" (en el diseño aparecen en el pie de la página de términos).
2. **Descripción para Google:** dice "Visitas prepagadas, obra y una tienda pequeña". Conviene cambiarla, por ejemplo: "Casa Estudio Rafael Cauduro en Cuernavaca: obra, visitas guiadas, cartelera y tienda."
3. **Versión en inglés (/en):** revisar que use los mismos textos que `i18n-en.js`.
4. **Aspecto visual** (tipografías Spectral + Jost, colores, tamaños): para compararlo necesito capturas de pantalla del sitio publicado.
