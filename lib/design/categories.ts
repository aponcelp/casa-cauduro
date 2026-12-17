export const OBRA_CATEGORIES = [
  "murales",
  "gran-formato",
  "vidrio",
  "dibujo",
  "giclees",
  "escultorico",
] as const;

export type ObraCategory = (typeof OBRA_CATEGORIES)[number];

export function isObraCategory(value: string): value is ObraCategory {
  return (OBRA_CATEGORIES as readonly string[]).includes(value);
}

export const CATEGORY_META: Record<
  ObraCategory,
  { es: string; en: string; tagEs?: string; tagEn?: string }
> = {
  murales: { es: "Murales", en: "Murals" },
  "gran-formato": { es: "Gran Formato", en: "Large Format" },
  vidrio: { es: "Vidrio", en: "Glass" },
  dibujo: { es: "Dibujo", en: "Drawing" },
  giclees: {
    es: "Giclées",
    en: "Giclées",
    tagEs: "Edición limitada",
    tagEn: "Limited edition",
  },
  escultorico: {
    es: "Escultórico",
    en: "Sculpture",
    tagEs: "Bronce · Volumen",
    tagEn: "Bronze · Volume",
  },
};

/** Mosaic / hero pools for home category tiles (existing public/media names). */
export const CATEGORY_MOSAIC: Record<ObraCategory, string[]> = {
  murales: [
    "/media/condominio_fachada1.jpg",
    "/media/condominio_escalera.jpg",
    "/media/scjn_tortura.jpg",
    "/media/scjn_introito.jpg",
    "/media/metro_paris.jpg",
    "/media/metro_londres.jpg",
    "/media/condominio_detalle_fachada.jpg",
  ],
  "gran-formato": [
    "/media/oleo_05.webp",
    "/media/oleo_11.webp",
    "/media/oleo_01.webp",
    "/media/oleo_12.webp",
    "/media/oleo_04.webp",
    "/media/obra_min_serie_discapacitados.jpg",
  ],
  vidrio: [
    "/media/vidrio_viejito.webp",
    "/media/vidrio_liliana.webp",
    "/media/obra_min_vidrio_craneos_ambar.jpg",
    "/media/obra_min_vidrio_craneos_verde.jpg",
    "/media/vidrio_hombre.webp",
  ],
  dibujo: [
    "/media/dibujo_acapulco_palmera.jpg",
    "/media/dibujo_buhos.jpg",
    "/media/dibujo_minotauro.jpg",
    "/media/dibujo_cauduro_1970.jpg",
  ],
  giclees: [
    "/media/giclee_fiesta_dia_de_muertos.webp",
    "/media/giclee_autorretrato_el_cauduro.webp",
    "/media/giclee_pablo_con_trascabo.webp",
    "/media/giclee_trenes_la_fiesta.webp",
  ],
  escultorico: [
    "/media/escultura_tzompantli.jpg",
    "/media/escultura_martir.jpg",
    "/media/escultura_retablo.jpg",
    "/media/escultura_tzompantli_detalle_1.jpg",
  ],
};

/** 1a Home hero — 6 slides, 6s each (cyc6). */
export const HOME_PAGE_HERO_IMAGES = [
  {
    src: "/media/obra_min_sodoma_y_gomorra.jpg",
    alt: "Sodoma y Gomorra, 1985",
  },
  {
    src: "/media/obra_min_angeles_de_la_conciencia.jpg",
    alt: "Ángeles de la conciencia, 1995",
  },
  {
    src: "/media/obra_min_historia_en_el_cabus.jpg",
    alt: "Historia en el cabús, 1993",
  },
  {
    src: "/media/obra_min_serie_discapacitados.jpg",
    alt: "Serie Prótesis, 2012",
  },
  {
    src: "/media/obra_min_trascabo_con_2_mujeres.jpg",
    alt: "Trascabo con 2 mujeres, 2006",
  },
  {
    src: "/media/obra_min_un_alma_en_angustia.jpg",
    alt: "Un alma en angustia, 2012",
  },
];

/** 3a Obra landing hero — 8 slides (cyc8). */
export const HOME_HERO_IMAGES = [
  {
    src: "/media/obra_min_historia_en_el_cabus.jpg",
    alt: "Historia en el cabús, 2007",
  },
  {
    src: "/media/obra_min_angel_exterminador.jpg",
    alt: "Ángel exterminador",
  },
  {
    src: "/media/obra_min_trascabo_con_2_mujeres.jpg",
    alt: "Trascabo con dos mujeres, 2006",
  },
  {
    src: "/media/obra_min_sodoma_y_gomorra.jpg",
    alt: "Sodoma y Gomorra, 1995",
  },
  {
    src: "/media/obra_min_dos_angeles_dos.jpg",
    alt: "Dos ángeles dos, 1996",
  },
  {
    src: "/media/obra_min_serie_discapacitados.jpg",
    alt: "Serie Prótesis",
  },
  {
    src: "/media/obra_min_un_alma_en_angustia.jpg",
    alt: "Un alma en angustia",
  },
  {
    src: "/media/obra_min_angeles_de_la_conciencia.jpg",
    alt: "Ángeles de la conciencia, 1995",
  },
];

export const CONTACT_HERO_IMAGES = [
  {
    src: "/media/obra_min_fiesta_dia_de_muertos.jpg",
    alt: "Fiesta del día de muertos",
  },
  {
    src: "/media/obra_min_un_alma_en_angustia.jpg",
    alt: "Un alma en angustia",
  },
  {
    src: "/media/obra_min_sodoma_y_gomorra.jpg",
    alt: "Sodoma y Gomorra",
  },
];

export const VISIT_HERO_IMAGES = [
  "/media/casa_img_entrada.jpg",
  "/media/casa_img_sala1.jpg",
  "/media/casa_img_jardin1.jpg",
];

export const AUTOR_HERO_IMAGES = [
  {
    src: "/media/obra_min_sodoma_y_gomorra.jpg",
    alt: "Sodoma y Gomorra, 1985",
  },
  {
    src: "/media/obra_min_angeles_de_la_conciencia.jpg",
    alt: "Ángeles de la conciencia, 1995",
  },
  {
    src: "/media/obra_min_un_alma_en_angustia.jpg",
    alt: "Un alma en angustia, 2012",
  },
];

export type GalleryItem = { t: string; src: string; c?: string };

export const CONDO_GALLERY: GalleryItem[] = [
  { t: "Fachada", src: "/media/condominio_fachada1.jpg" },
  { t: "Detalle de fachada", src: "/media/condominio_detalle_fachada.jpg" },
  { t: "Espacios subterráneos", src: "/media/condominio_espacios_bk.png" },
  { t: "Alondra", src: "/media/condominio_alondra_bk.png" },
  { t: "La cárcel de los niños", src: "/media/condominio_carcel_bk.png" },
  { t: "El fisgón", src: "/media/condominio_el_fisgon_bk.png" },
  { t: "Sabines", src: "/media/condominio_sabines_bk.png" },
  { t: "Fiesta", src: "/media/condominio_fiesta_bk.png" },
  { t: "La escalera de Nicky", src: "/media/condominio_escalera.jpg" },
  { t: "La pelea", src: "/media/condominio_pelea_bk.png" },
  { t: "Niños fisgones", src: "/media/condominio_ninos_fisgones_bk.png" },
  { t: "La fiesta", src: "/media/condominio_la_fiesta_bk.png" },
  { t: "De la Peña", src: "/media/condominio_de_la_pena_bk.png" },
  { t: "Refrigerador", src: "/media/condominio_refrigerador_bk.png" },
  { t: "Lavanderas", src: "/media/condominio_lavanderas_bk.png" },
  { t: "Graffiti", src: "/media/condominio_graffiti_bk.jpg" },
];

export const SCJN_GALLERY: GalleryItem[] = [
  { t: "Introito", src: "/media/scjn_introito_t.webp" },
  { t: "Tzompantli", src: "/media/scjn_tzompantli_t.webp" },
  { t: "Procesos viciados", src: "/media/scjn_procesos_viciados_t.webp" },
  { t: "Violación", src: "/media/scjn_violacion_t.webp" },
  { t: "Homicidio", src: "/media/scjn_homicidio_t.webp" },
  { t: "Tortura", src: "/media/scjn_tortura_t.webp" },
  { t: "Secuestro", src: "/media/scjn_secuestro_t.webp" },
  { t: "Cárcel", src: "/media/scjn_carcel_t.webp" },
  { t: "Represión", src: "/media/scjn_represion_t.webp" },
];

export const METRO_PARIS: GalleryItem[] = [
  { t: "Metro de París", c: "Vista general", src: "/media/metro_paris.jpg" },
  {
    t: "Metro de París · detalle",
    c: "Detalle",
    src: "/media/metro_paris_detalle.jpg",
  },
];

export const METRO_LONDRES: GalleryItem[] = [
  { t: "Metro de Londres", c: "Vista general", src: "/media/metro_londres.jpg" },
  {
    t: "Metro de Londres · detalle",
    c: "Detalle",
    src: "/media/metro_londres_detalle.jpg",
  },
];

export const OLEO_SERIES = [
  {
    name: "Ángeles",
    yrs: "1995 – 1996",
    items: [
      { yr: "1995", t: "Ángeles de la conciencia", src: "/media/oleo_05.webp" },
      { yr: "1995", t: "Ángeles en el andén", src: "/media/oleo_06.webp" },
      { yr: "1995", t: "Nos cargaron los ángeles", src: "/media/oleo_08.webp" },
      { yr: "1996", t: "Dos ángeles dos", src: "/media/oleo_07.webp" },
    ],
  },
  {
    name: "Sodoma y Gomorra",
    yrs: "1995 – 1996",
    items: [
      { yr: "1995", t: "Ángel de Sodoma y Gomorra", src: "/media/oleo_09.webp" },
      { yr: "1995", t: "Sodoma y Gomorra", src: "/media/oleo_11.webp" },
      {
        yr: "1996",
        t: "24 y entonces Jehová hizo llover",
        src: "/media/oleo_10.webp",
      },
    ],
  },
  {
    name: "Prótesis",
    yrs: "2006",
    items: [
      { yr: "2006", t: "Pablo con trascabo", src: "/media/oleo_12.webp" },
      { yr: "2006", t: "Trascabo con dos mujeres", src: "/media/oleo_13.webp" },
      { yr: "2006", t: "Trascabo", src: "/media/oleo_14.webp" },
    ],
  },
  {
    name: "Trenes",
    yrs: "2007 – 2008",
    items: [
      { yr: "2007", t: "Historia en el cabús", src: "/media/oleo_01.webp" },
      {
        yr: "2007",
        t: "Deshacen máquina de vapor N de M",
        src: "/media/oleo_02.webp",
      },
      { yr: "2008", t: "La fiesta", src: "/media/oleo_03.webp" },
      { yr: "2007", t: "Vagón rojo", src: "/media/oleo_04.webp" },
    ],
  },
] as const;

export const VIDRIO_GALLERY: GalleryItem[] = [
  { t: "Liliana · 2002", src: "/media/vidrio_liliana.webp" },
  { t: "Tzompantli enmarcado en metal · 2002", src: "/media/vidrio_tz_metal.webp" },
  { t: "Figura de un hombre · 2002", src: "/media/vidrio_hombre.webp" },
  { t: "Viejito roto · 2002", src: "/media/vidrio_viejito.webp" },
  { t: "Tzompantli de 9 cráneos · 2002", src: "/media/vidrio_tz_9.webp" },
  { t: "Francisco y Ortega · 2003", src: "/media/vidrio_fo_completo.webp" },
  { t: "Francisco y Ortega · 1 de 2", src: "/media/vidrio_fo1.webp" },
  { t: "Francisco y Ortega · 2 de 2", src: "/media/vidrio_fo2.webp" },
  { t: "Cadáver de perro · 2003", src: "/media/vidrio_perro.webp" },
];

export const DIBUJO_SETS = [
  {
    name: "Caricaturas",
    items: [
      { yr: "1970", t: "Cauduro", src: "/media/dibujo_cauduro_1970.jpg" },
      { yr: "", t: "Personalidades", src: "/media/dibujo_personalidades.jpg" },
      { yr: "", t: "Importación", src: "/media/dibujo_importacion.jpg" },
      { yr: "", t: "Pelé", src: "/media/dibujo_pele.jpg" },
    ],
  },
  {
    name: "Bocetos",
    items: [
      { yr: "1980", t: "Fantasías de luz", src: "/media/dibujo_fantasias_de_luz.jpg" },
      {
        yr: "1995",
        t: "Crucificado de las tijeras",
        src: "/media/dibujo_crucificado_tijeras.jpg",
      },
      {
        yr: "2000",
        t: "El mártir de la comunicación",
        src: "/media/dibujo_martir_comunicacion.jpg",
      },
      {
        yr: "2010",
        t: "La Virgen de la Soledad",
        src: "/media/dibujo_virgen_soledad.jpg",
      },
    ],
  },
  {
    name: "Dibujos",
    items: [
      { yr: "1999", t: "Acapulco y palmera", src: "/media/dibujo_acapulco_palmera.jpg" },
      { yr: "", t: "Minotauro en bicicleta", src: "/media/dibujo_minotauro.jpg" },
      { yr: "", t: "Anatomía", src: "/media/dibujo_anatomia.jpg" },
      {
        yr: "1989",
        t: "Les hicieron la vida de cuadritos a los búhos",
        src: "/media/dibujo_buhos.jpg",
      },
    ],
  },
] as const;

export const GICLEE_SETS = [
  {
    name: "Serie Prótesis",
    items: [
      { t: "Cepillo", src: "/media/giclee_protesis_cepillo.webp" },
      { t: "Blusa", src: "/media/giclee_protesis_blusa.webp" },
      { t: "Enchufe", src: "/media/giclee_protesis_enchufe.webp" },
      { t: "Secadora", src: "/media/giclee_protesis_secadora.webp" },
      { t: "Zapato", src: "/media/giclee_protesis_zapato.webp" },
    ],
  },
  {
    name: "Serie Trenes",
    items: [
      { t: "Deshacen · Máquina de vapor NdeM", src: "/media/giclee_trenes_deshaces.webp" },
      { t: "Historia en el cabús", src: "/media/giclee_trenes_cabus.webp" },
      { t: "La fiesta", src: "/media/giclee_trenes_la_fiesta.webp" },
      { t: "Vagón rojo", src: "/media/giclee_trenes_vagon_rojo.webp" },
    ],
  },
  {
    name: "Obra gráfica",
    items: [
      { t: "Autorretrato «El Cauduro»", src: "/media/giclee_autorretrato_el_cauduro.webp" },
      { t: "Cabeza de aguilucho", src: "/media/giclee_cabeza_aguilucho.webp" },
      { t: "Cabeza de búho", src: "/media/giclee_cabeza_buho.webp" },
      { t: "Cadáver de perro", src: "/media/giclee_cadaver_perro.webp" },
      { t: "El Condominio · Escalera de Niki", src: "/media/giclee_escalera_niki.webp" },
      { t: "El torso de Belvedere", src: "/media/giclee_torso_belvedere.webp" },
      { t: "Estaquitas con viejito", src: "/media/giclee_estaquitas_viejito.webp" },
      { t: "Fiesta del día de muertos", src: "/media/giclee_fiesta_dia_de_muertos.webp" },
      { t: "Les hicieron la vida de cuadritos a los búhos", src: "/media/giclee_cuadritos_buhos.webp" },
      { t: "Pablo con trascabo", src: "/media/giclee_pablo_con_trascabo.webp" },
      { t: "Tiradero NdeM", src: "/media/giclee_tiradero_ndem.webp" },
      { t: "Trascabo con dos mujeres", src: "/media/giclee_trascabo_dos_mujeres.webp" },
    ],
  },
] as const;

export const ESCULTURA_SETS = [
  {
    t: "Tzompantli",
    main: "/media/escultura_tzompantli.jpg",
    det: [
      "/media/escultura_tzompantli_detalle_1.jpg",
      "/media/escultura_tzompantli_detalle_2.jpg",
    ],
  },
  {
    t: "El Mártir",
    main: "/media/escultura_martir.jpg",
    det: [
      "/media/escultura_martir_detalle_1.jpg",
      "/media/escultura_martir_detalle_2.jpg",
    ],
  },
] as const;

export const PENITENTES = [1, 2, 3, 4].map((n) => ({
  t: `Penitente ${n}`,
  anverso: `/media/escultura_p${n}a.jpg`,
  reverso: `/media/escultura_p${n}r.jpg`,
}));

export const POSTERS = [
  {
    yr: "1976",
    v: "Casa del Lago · Galería del Sótano",
    c: "Ciudad de México",
    src: "/media/posters_1976_casa_del_lago.jpg",
  },
  {
    yr: "1981",
    v: "Galería de Arte Misrachi",
    c: "Ciudad de México",
    src: "/media/posters_1981_misrachi.jpg",
  },
  {
    yr: "1982",
    v: "Galería de Arte Misrachi",
    c: "Ciudad de México",
    src: "/media/posters_1982_misrachi.jpg",
  },
  {
    yr: "1984",
    v: "Museo del Palacio de Bellas Artes",
    c: "Ciudad de México",
    src: "/media/posters_1984_bellas_artes.jpg",
  },
  {
    yr: "1986",
    v: "Galería de Arte Misrachi",
    c: "Ciudad de México",
    src: "/media/posters_1986_misrachi.jpg",
  },
  {
    yr: "1991",
    v: "Museo de Arte Moderno",
    c: "Ciudad de México",
    src: "/media/posters_1991_mam.jpg",
  },
  {
    yr: "1991",
    v: "Galería Louis Newman",
    c: "Beverly Hills, EUA",
    src: "/media/posters_1991_louis_newman.jpg",
  },
  {
    yr: "1992",
    v: "Museo de la Ciudad de León",
    c: "León, Guanajuato",
    src: "/media/posters_1992_leon.jpg",
  },
  {
    yr: "2020",
    v: "Museo de Bellas Artes",
    c: "Toluca, Estado de México",
    src: "/media/posters_2020_toluca.jpg",
  },
  {
    yr: "2021",
    v: "Zanbatha · Museo del Valle de la Luna",
    c: "Lerma, Estado de México",
    src: "/media/posters_2021_zanbatha.jpg",
  },
  {
    yr: "2022",
    v: "Colegio de San Ildefonso",
    c: "Ciudad de México",
    src: "/media/posters_2022_san_ildefonso.jpg",
  },
  {
    yr: "2022",
    v: "Museo Morelense de Arte Contemporáneo",
    c: "Cuernavaca, Morelos",
    src: "/media/posters_2022_mmac.jpg",
  },
  {
    yr: "2022",
    v: "Senado de la República",
    c: "Ciudad de México",
    src: "/media/posters_2022_senado.jpg",
  },
  {
    yr: "2024",
    v: "Museo de la Ciudad de Cuernavaca",
    c: "Cuernavaca, Morelos",
    src: "/media/posters_2024_mucic.jpg",
  },
  {
    yr: "2024",
    v: "Museo de las Artes · UdeG",
    c: "Guadalajara, Jalisco",
    src: "/media/posters_2024_musa.jpg",
  },
  {
    yr: "2024",
    v: "Museo Salvador Almaraz",
    c: "Irapuato, Guanajuato",
    src: "/media/posters_2024_almaraz.jpg",
  },
] as const;

/** Family-pending years left as in content (do not invent). */
export const BIO_TIMELINE: { yr: string; es: string; en: string }[] = [
  { yr: "1950", es: "Nace en la Ciudad de México.", en: "Born in Mexico City." },
  {
    yr: "1968–72",
    es: "Estudios superiores de Arquitectura y Diseño Industrial en la Universidad Iberoamericana, CDMX.",
    en: "Studies Architecture and Industrial Design at Universidad Iberoamericana, Mexico City.",
  },
  {
    yr: "1976",
    es: "Primera exposición individual en la Casa del Lago, UNAM, CDMX.",
    en: "First solo exhibition at Casa del Lago, UNAM, Mexico City.",
  },
  {
    yr: "1981",
    es: "Expone en la Galería de Arte Misrachi, que lo representa por varios años.",
    en: "Exhibits at Galería de Arte Misrachi, which represents him for several years.",
  },
  {
    yr: "1984",
    es: "“Retrospectiva” en el Museo Nacional del Palacio de Bellas Artes.",
    en: "“Retrospective” at the Museo Nacional del Palacio de Bellas Artes.",
  },
  {
    yr: "1985",
    es: "“Surface and Illusion” en Alex Rosenberg Gallery, Nueva York. Diseña la estampilla postal del primer astronauta mexicano.",
    en: "“Surface and Illusion” at Alex Rosenberg Gallery, New York. Designs the stamp for Mexico’s first astronaut.",
  },
  {
    yr: "1986",
    es: "Mural “Comunicaciones” en el Pabellón Mexicano de la Exposición Mundial Expo 86, Vancouver.",
    en: "Mural “Comunicaciones” in the Mexican Pavilion at Expo 86, Vancouver.",
  },
  {
    yr: "1988",
    es: "“Recent Works” en Louis Newman Galleries, Beverly Hills. Realiza la portada del libro de texto gratuito de la SEP.",
    en: "“Recent Works” at Louis Newman Galleries, Beverly Hills. Creates the cover for Mexico’s free textbook.",
  },
  {
    yr: "1990",
    es: "Murales “Escenarios subterráneos” en la estación Insurgentes del metro, CDMX.",
    en: "Murals “Escenarios subterráneos” at Insurgentes Metro station, Mexico City.",
  },
  {
    yr: "1991",
    es: "Exposición individual en el Museo de Arte Moderno, CDMX.",
    en: "Solo exhibition at the Museo de Arte Moderno, Mexico City.",
  },
  {
    yr: "1993",
    es: "Expone en el Flint Institute of Art, Michigan, y en “Europalia” en Oostende, Bélgica.",
    en: "Exhibits at the Flint Institute of Art, Michigan, and at “Europalia” in Ostend, Belgium.",
  },
  {
    yr: "1994",
    es: "Participa en la V Bienal de La Habana. El documental “Rafael Cauduro: Perversión y mentira” compite en la Bienal de Cine de Arte del Centro Georges Pompidou, París.",
    en: "Participates in the 5th Havana Biennial. The documentary “Rafael Cauduro: Perversión y mentira” screens at the Pompidou art-film biennial, Paris.",
  },
  {
    yr: "1995",
    es: "“De ángeles, calvarios, calaveras y otras calamidades” en la Sala Nacional del Palacio de Bellas Artes.",
    en: "“De ángeles, calvarios, calaveras y otras calamidades” at the Sala Nacional, Palacio de Bellas Artes.",
  },
  {
    yr: "1997",
    es: "Escenografía de “Día de Muertos” para el Ballet de Arizona, Phoenix.",
    en: "Stage design for “Día de Muertos” for Ballet Arizona, Phoenix.",
  },
  {
    yr: "1998",
    es: "Exposición individual en la Galería Acquavella, Caracas.",
    en: "Solo exhibition at Galería Acquavella, Caracas.",
  },
  {
    yr: "1999",
    es: "Escenografía y vestuario de la ópera “Salomé” en el Palacio de Bellas Artes.",
    en: "Sets and costumes for the opera “Salomé” at the Palacio de Bellas Artes.",
  },
  {
    yr: "2000",
    es: "Artista residente en Pilchuck Glass School, donde se involucra con el vidrio. Expone en Galería Tasende, La Jolla, California.",
    en: "Artist in residence at Pilchuck Glass School; begins working in glass. Exhibits at Galería Tasende, La Jolla, California.",
  },
  {
    yr: "2001",
    es: "Residencia en Bullseye Glass, Portland, Oregon. Se publica el libro “Un posible itinerario” (Editorial Vid).",
    en: "Residency at Bullseye Glass, Portland, Oregon. “Un posible itinerario” is published (Editorial Vid).",
  },
  {
    yr: "2003",
    es: "Participa en la Primera Bienal de China, Beijing.",
    en: "Participates in the First China Biennial, Beijing.",
  },
  {
    yr: "2006",
    es: "“Siete artistas por la Tolerancia” en el Museo Memoria y Tolerancia, CDMX.",
    en: "“Siete artistas por la Tolerancia” at Museo Memoria y Tolerancia, Mexico City.",
  },
  {
    yr: "2008",
    es: "Murales “Siete crímenes mayores” y un Tzompantli para la Suprema Corte de Justicia, CDMX.",
    en: "Murals “Siete crímenes mayores” and a Tzompantli for the Supreme Court of Justice, Mexico City.",
  },
  {
    yr: "2010",
    es: "Reconocimiento por su obra mural en el Segundo Encuentro Internacional de Pintura Mural, Guanajuato.",
    en: "Recognition for his mural work at the Second International Mural Painting Encounter, Guanajuato.",
  },
  {
    yr: "2014",
    es: "Murales del Edificio Cauduro, Col. Roma Norte, CDMX. Doctorado Honoris Causa por la Universidad Autónoma del Estado de México.",
    en: "Murals of the Edificio Cauduro, Roma Norte, Mexico City. Honorary doctorate from Universidad Autónoma del Estado de México.",
  },
  {
    yr: "2015",
    es: "Recibe la Venera “José María Morelos y Pavón”, morelense de excelencia.",
    en: "Receives the “José María Morelos y Pavón” medal for excellence in Morelos.",
  },
  {
    yr: "2016",
    es: "“Homenaje a Rafael Cauduro”, exposición de giclées en el Museo de la Ciudad de Cuernavaca.",
    en: "“Homenaje a Rafael Cauduro”, giclée exhibition at the Museo de la Ciudad de Cuernavaca.",
  },
  {
    yr: "2017",
    es: "“Estratos del Arte” en Casa Lamm, CDMX.",
    en: "“Estratos del Arte” at Casa Lamm, Mexico City.",
  },
  {
    yr: "2019",
    es: "La Lotería Nacional dedica a su obra los billetes del Sorteo Superior 2583. Recibe la Venera Cuernavaca.",
    en: "Mexico’s National Lottery features his work on tickets for Sorteo Superior 2583. Receives the Venera Cuernavaca.",
  },
  {
    yr: "2022",
    es: "Fallece el 3 de diciembre en su casa de Cuernavaca, Morelos, a los 72 años.",
    en: "Dies on 3 December at his home in Cuernavaca, Morelos, at age 72.",
  },
];
