/** Full mural / gran-formato intros (ES canonical; EN parallel).
 * Source: design-reference + Alfredo Drive/paste (complete ES from design HTML).
 */

export type LocaleCopy = { es: string; en: string };

export type MuralSectionCopy = {
  date: LocaleCopy;
  title: LocaleCopy;
  summary: LocaleCopy;
  more: LocaleCopy[];
};

export const CONDOMINIO_COPY: MuralSectionCopy = {
  date: {
    es: "Ciudad de México · 2011 – 2014 · Condominio",
    en: "Mexico City · 2011 – 2014 · Condominio",
  },
  title: {
    es: "Edificio Cauduro",
    en: "Cauduro Building",
  },
  summary: {
    es: "El mural que habita su propio edificio en Av. Veracruz 62, colonia Roma Norte, Ciudad de México.",
    en: "The mural that inhabits his own building at Av. Veracruz 62, Roma Norte, Mexico City.",
  },
  more: [
    {
      es: "Promovido por Antonio Cordero y levantado con el arquitecto Antonio Farré, Condominio ocupa una fachada de aproximadamente 8 × 15 metros. Óleos y acrílicos se adhieren a la tela y a los bastidores para construir, a escala monumental, escenas de la vida cotidiana de un edificio de departamentos: vecinos que se asoman, niños fisgones, la fiesta, el refrigerador, las lavanderas, el grafiti.",
      en: "Promoted by Antonio Cordero and built with architect Antonio Farré, Condominio occupies a façade of about 8 × 15 meters. Oils and acrylics adhere to canvas and stretchers to build, at monumental scale, scenes of everyday life in an apartment building: neighbors looking out, snooping children, the party, the refrigerator, the laundry women, the graffiti.",
    },
    {
      es: "Como la Tallera de Cuernavaca ya no estaba disponible, Cauduro adaptó el garaje de su casa, hoy Casa Cauduro, como taller para trabajar los paneles, que después se trasladaron a la Ciudad de México.",
      en: "Because La Tallera in Cuernavaca was no longer available, Cauduro adapted the garage of his house — today’s Casa Cauduro — as a workshop for the panels, later moved to Mexico City.",
    },
    {
      es: "Fiel a su idea de ser «pintor de epidermis», el mural es una fachada que finge otra fachada: ventanas, muros y habitantes que parecen formar parte del inmueble. Hoy la obra convive con la cocina de Marta Ortiz en el restaurante Filigrana, donde puede visitarse en persona.",
      en: "True to his idea of being a “painter of epidermis,” the mural is a façade that pretends to be another façade: windows, walls and inhabitants that seem part of the building. Today the work sits alongside Marta Ortiz’s cuisine at Filigrana restaurant, where it can be visited in person.",
    },
  ],
};

export const SCJN_COPY: MuralSectionCopy = {
  date: {
    es: "Ciudad de México · 2006 – 2009",
    en: "Mexico City · 2006 – 2009",
  },
  title: {
    es: "Suprema Corte de Justicia — Un clamor por la justicia. Los siete crímenes mayores",
    en: "Supreme Court of Justice — A cry for justice. The seven major crimes",
  },
  summary: {
    es: "Ciclo mural en el cubo de escaleras suroeste —la escalera de los ministros— de la Suprema Corte de Justicia de la Nación.",
    en: "Mural cycle in the southwest stairwell — the justices’ stair — of Mexico’s Supreme Court of Justice.",
  },
  more: [
    {
      es: "Siete escenas acompañan a quien sube y abordan siete delitos: procesos viciados, violación, homicidio, tortura, secuestro, cárcel y represión, precedidos por un Introito y un Tzompantli de 238 cráneos. Con perspectivas forzadas, los muros parecen agrietarse y venirse encima del espectador, obligándolo a mirar lo que suele ocultarse.",
      en: "Seven scenes accompany those who climb and address seven crimes: tainted proceedings, rape, homicide, torture, kidnapping, prison and repression, preceded by an Introito and a Tzompantli of 238 skulls. With forced perspectives, the walls seem to crack and bear down on the viewer, forcing them to look at what is usually hidden.",
    },
    {
      es: "El ciclo se trabajó en ocho paneles de MDF con bastidor de fierro en La Tallera, en Cuernavaca; los granaderos de vidrio se realizaron en Taunusstein, Alemania. Para prepararlo, Cauduro visitó dos cárceles —en Querétaro y en el Estado de México— y conversó con víctimas. Los granaderos posaron bajo la jacaranda del jardín de la Casa Cauduro; uno de ellos preguntó: «Oiga, maestro, usted nos está retratando como los malos, ¿verdad?».",
      en: "The cycle was worked on eight MDF panels with iron stretchers at La Tallera in Cuernavaca; the glass riot police were made in Taunusstein, Germany. To prepare it, Cauduro visited two prisons — in Querétaro and in the State of Mexico — and spoke with victims. The riot police posed under the jacaranda in Casa Cauduro’s garden; one of them asked: “Hey maestro, you’re portraying us as the bad guys, right?”",
    },
    {
      es: "El mural se inauguró en julio de 2009.",
      en: "The mural was inaugurated in July 2009.",
    },
  ],
};

export const METRO_COPY: MuralSectionCopy = {
  date: {
    es: "Ciudad de México · 1990",
    en: "Mexico City · 1990",
  },
  title: {
    es: "Metro Insurgentes — Escenarios subterráneos",
    en: "Metro Insurgentes — Underground scenarios",
  },
  summary: {
    es: "Murales para la estación Insurgentes del Metro de la Ciudad de México, realizados con Carla Hernández.",
    en: "Murals for Insurgentes station of the Mexico City Metro, made with Carla Hernández.",
  },
  more: [
    {
      es: "Una galería pública bajo la ciudad, donde el andén capitalino dialoga con los de París y Londres. Con técnicas de hiperrealismo, los muros simulan humedad, desgaste y el paso del tiempo, de modo que la pintura parece formar parte de la propia estación. «En el deterioro hay una narrativa», decía Cauduro.",
      en: "A public gallery beneath the city, where the capital’s platform converses with those of Paris and London. With hyperrealist techniques, the walls imitate damp, wear and the passage of time, so the painting seems part of the station itself. “In decay there is a narrative,” Cauduro used to say.",
    },
    {
      es: "Entre las superficies pintadas aparece un grafiti: «Cauduro Estubo Aquí 9-X-90». Para el artista, el grafiti clandestino expresaba el drama del anonimato del individuo moderno —«Grafiteo luego existo. Yo también puedo trascender»—; de esa inscripción toma su título el libro Aquí estubo Cauduro (Trilce, 2022).",
      en: "Among the painted surfaces appears a graffiti: “Cauduro Estubo Aquí 9-X-90.” For the artist, clandestine graffiti expressed the drama of the modern individual’s anonymity — “I graffiti, therefore I am. I too can transcend” —; that inscription gives its title to the book Aquí estubo Cauduro (Trilce, 2022).",
    },
    {
      es: "El mural, coautoría con Carla Hernández Esquivel —quien lo registró también como Entre muros—, se concluyó en octubre de 1990.",
      en: "The mural, co-authored with Carla Hernández Esquivel — who also registered it as Entre muros — was completed in October 1990.",
    },
  ],
};

export const OLEO_INTRO = {
  title: {
    es: "La realidad, intensificada",
    en: "Reality, intensified",
  } as LocaleCopy,
  paragraphs: [
    {
      es: "Técnicas mixtas sobre tela, muchas de ellas desarrolladas por el propio Cauduro, llevadas al extremo del detalle. En series como Ángeles, Sodoma y Gomorra y Trenes, lo cotidiano —vagones, fachadas, cuartos, muros descarapelados— se transfigura en una realidad más intensa que la real.",
      en: "Mixed techniques on canvas, many developed by Cauduro himself, taken to the extreme of detail. In series such as Ángeles, Sodoma y Gomorra and Trenes, the everyday — railway cars, façades, rooms, peeling walls — is transfigured into a reality more intense than the real.",
    },
    {
      es: "Cauduro rechazaba la etiqueta de hiperrealista: «Siempre que se habla de mi obra se incluyen palabras como realidad, o peor aún, hiperrealidad. Es como estar excesivamente muerto». Lo suyo era, parafraseando a Kundera, una «mentira comprensible»: la ilusión como el mejor lugar para criticar la realidad.",
      en: "Cauduro rejected the hyperrealist label: “Whenever people talk about my work they include words like reality, or worse, hyperreality. It’s like being excessively dead.” His was, paraphrasing Kundera, a “comprehensible lie”: illusion as the best place to criticize reality.",
    },
    {
      es: "No pintaba seres humanos, sino sus huellas, «en el mismo nivel que un ladrillo o una ventana». Y el deterioro —el óxido, la pátina, el musgo— no era para él algo negativo: «lo veo como algo maravilloso; para mí significa una continuación, un símbolo de vida».",
      en: "He did not paint human beings, but their traces, “on the same level as a brick or a window.” And decay — rust, patina, moss — was not negative for him: “I see it as something wonderful; for me it means a continuation, a symbol of life.”",
    },
    {
      es: "Lo que aquí se reúne es apenas una muestra de su producción en gran formato: una selección para asomarse a una obra mucho más vasta.",
      en: "What is gathered here is only a glimpse of his large-format production: a selection that opens onto a far vaster body of work.",
    },
  ] as LocaleCopy[],
};

/** ~16 Casa Cauduro photos for the visit gallery (web-sized under public/media). */
export const CASA_GALLERY: { t: string; tEn: string; src: string }[] = [
  { t: "Entrada", tEn: "Entrance", src: "/media/casa_img_entrada.jpg" },
  { t: "Sala", tEn: "Living room", src: "/media/casa_img_sala1.jpg" },
  { t: "Sala II", tEn: "Living room II", src: "/media/casa_img_sala2.jpg" },
  { t: "Retablo", tEn: "Altarpiece", src: "/media/casa_img_retablo.jpg" },
  { t: "Comedor", tEn: "Dining room", src: "/media/casa_img_comedor.jpg" },
  { t: "Pasillo", tEn: "Hallway", src: "/media/casa_img_pasillo.jpg" },
  { t: "Cocina", tEn: "Kitchen", src: "/media/casa_img_cocina.jpg" },
  { t: "Biblioteca", tEn: "Library", src: "/media/casa_img_biblioteca.jpg" },
  { t: "Habitación", tEn: "Bedroom", src: "/media/casa_img_habitacion.jpg" },
  { t: "Estudio", tEn: "Studio", src: "/media/casa_img_estudio1.jpg" },
  { t: "Estudio II", tEn: "Studio II", src: "/media/casa_img_estudio2.jpg" },
  { t: "Estudio III", tEn: "Studio III", src: "/media/casa_img_estudio3.jpg" },
  { t: "Estudio IV", tEn: "Studio IV", src: "/media/casa_img_estudio4.jpg" },
  { t: "Jardín", tEn: "Garden", src: "/media/casa_img_jardin1.jpg" },
  { t: "Jardín II", tEn: "Garden II", src: "/media/casa_img_jardin2.jpg" },
  { t: "Alberca · estudio", tEn: "Pool · studio", src: "/media/casa_img_alberca.jpg" },
  { t: "Baño", tEn: "Bathroom", src: "/media/casa_img_bano.jpg" },
];
