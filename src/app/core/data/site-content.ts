import {
  DownloadItem,
  GalleryImage,
  LibraryGroup,
  NavigationItem,
  ResourceItem,
  VideoItem,
} from '../models/site-content.model';

export const NAVIGATION: readonly NavigationItem[] = [
  { label: 'EA para la GIRSU', fragment: 'presentacion' },
  { label: 'Estrategia', fragment: 'estrategia' },
  { label: 'Recursos educativos', fragment: 'recursos' },
  { label: 'Normativa', fragment: 'biblioteca' },
];

export const STRATEGY_DOWNLOADS: readonly DownloadItem[] = [
  {
    title:
      'Estrategia Provincial de Educación Ambiental para la Gestión Integral de Residuos Sólidos Urbanos',
    description: 'Diagnóstico, objetivos, ejes, acciones, indicadores y monitoreo.',
    format: 'PDF',
  },
];

export const PEDAGOGICAL_RESOURCES: readonly ResourceItem[] = [
  {
    title: 'Manuales para docentes',
    image: {
      src: 'assets/resources/card-1.png',
      alt: 'Jóvenes participando en una actividad de educación ambiental',
    },
    description:
      'Fundamentos, estrategias pedagógicas, propuestas de actividades para trabajar la gestión de residuos en el aula.',
    tags: ['Inicial', 'Primario', 'Secundario', 'Superior'],
  },
  {
    title: 'Cartillas para docentes',
    image: {
      src: 'assets/resources/card-2.png',
      alt: 'Grupo participando en una jornada de separación de residuos',
    },
    description:
      'Guías prácticas con actividades, fichas y recursos gráficos para la enseñanza cotidiana.',
    tags: ['Inicial', 'Primario', 'Secundario'],
  },
  {
    eyebrow: 'Aprender jugando',
    title: 'Kits educativos',
    image: { src: 'assets/resources/card-3.png', alt: 'Mi bitácora de residuos GIRSUMANÍA' },
    description: 'Juegos, cuadernillos, cómics y materiales didácticos para cada nivel.',
    tags: ['Inicial', 'Primario', 'Secundario'],
  },
  {
    eyebrow: 'Innovación digital',
    title: 'Aplicación para estudiantes',
    image: {
      src: 'assets/resources/card-4.png',
      alt: 'Captura del juego Separación en origen de la aplicación educativa',
    },
    description: 'Juegos, trivias y desafíos sobre separación en origen, con puntos y ranking.',
    tags: ['Primario', 'Secundario'],
    href: '/aplicacion',
  },
];

// Fuente: Feedback videos + productos, pestaña «1- VIDEOS», columnas G e I.
export const VIDEOS: readonly VideoItem[] = [
  {
    title: 'Residuos: el problema y la solución',
    description:
      'Por qué los residuos son un problema en Jujuy y cómo reducir, reutilizar y reciclar ayuda a resolverlo.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/JqYmOTu97Ns',
  },
  {
    title: 'Lo que tirás, vuelve.',
    description:
      'Cómo los residuos afectan el suelo, el agua, el aire y la biodiversidad en las regiones de Jujuy.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/YJEUnz_R77k',
  },
  {
    title: 'El verdadero “costo” de la basura',
    description:
      'Qué efectos tiene la basura sobre la salud y actividades económicas como el turismo.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/1PFkIanSFew',
  },
  {
    title: 'El camino de los residuos',
    description: 'Qué cambió en el recorrido de los residuos en Jujuy con la Ley GIRSU.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/oRxi7tpuX4E',
  },
  {
    title: 'El camino de los residuos - Parte II',
    description: 'Cómo las decisiones que tomamos al descartar un residuo influyen en su destino.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/zpVAyO-Znos',
  },
  {
    title: '♫La Regla de las 3 R ♫',
    description: 'Ejemplos cotidianos para reducir el consumo, reparar objetos y volver a usarlos.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/6i84CucnwAc',
  },
  {
    title: 'Reciclaje en Acción: ¿A dónde va?',
    description:
      'Cómo separar los materiales que se pueden recuperar y qué lugar ocupa el compostaje.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/oRZvruQTfuc',
  },
  {
    title: 'Del residuo a la tierra',
    description: 'Qué residuos orgánicos se pueden compostar y cómo se transforman en abono.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/wSe4qSJvIHU',
  },
  {
    title: 'Cadena de valor: Todos somos parte',
    description:
      'El papel de municipios, cooperativas, organizaciones y vecinos en la gestión de residuos.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/RUvXPoo18XU',
  },
  {
    title: 'Todo se transforma: Economía Circular',
    description: 'Cómo la economía circular aprovecha los materiales y reduce los desechos.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/SvHjG3eMoSA',
  },
  {
    title: 'Experiencia de acción en cooperativas - Donde otros ven basura…',
    description:
      'Integrantes de cooperativas cuentan cómo clasifican materiales y qué impacto tiene su trabajo.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/DkB_6n9mYKE',
  },
  {
    title: 'Centro Ambiental Jujuy: El Corazón del sistema',
    description:
      'Un recorrido por la planta de clasificación, la de compostaje y el relleno sanitario del Centro Ambiental Jujuy.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/VUjH-CnPX7A',
  },
  {
    title: 'El cambio empieza en la escuela',
    description:
      'Escuelas jujeñas comparten experiencias de gestión de residuos y consumo responsable.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/-H0rtREZwFA',
  },
  {
    title: 'El poder de la ciudadanía',
    description:
      'Organizaciones de la sociedad civil muestran qué pueden lograr los vecinos cuando trabajan juntos.',
    duration: 'Video breve',
    youtubeUrl: 'https://youtu.be/WIeI0roXnIo',
  },
];

export const LIBRARY_GROUPS: readonly LibraryGroup[] = [
  {
    title: 'Normativa nacional',
    items: [
      {
        title: 'Ley N.º 27.621',
        description: 'Ley para la implementación de la Educación Ambiental Integral.',
        format: 'PDF',
      },
      {
        title: 'Ley Nacional de Educación N.º 26.206',
        description: 'Marco normativo del sistema educativo nacional.',
        format: 'PDF',
      },
      {
        title: 'Ley Yolanda N.º 27.592',
        description: 'Formación integral en ambiente para la función pública.',
        format: 'PDF',
        href: 'assets/normativa/ley-27592.pdf',
      },
    ],
  },
  {
    title: 'Normativa provincial',
    items: [
      {
        title: 'Ley Provincial N.º 5.954',
        description:
          'Gestión Integral de Residuos Sólidos Urbanos. Plan «Pachamama te cuido» y Empresa GIRSU Jujuy S.E.',
        format: 'PDF',
        href: 'assets/normativa/ley-5954.pdf',
      },
      {
        title: 'Ley Provincial N.º 6.048',
        description: 'Modificación del artículo 39 de la Ley N.º 5.954.',
        format: 'PDF',
        href: 'assets/normativa/ley-6048.pdf',
      },
      {
        title: 'Decreto N.º 6134-E-2022',
        description: 'Reglamentación de la Ley N.º 6.105 de Educación Ambiental.',
        format: 'PDF',
        href: 'assets/normativa/decreto-6134.pdf',
      },
      {
        title: 'Ley Provincial N.º 6.222',
        description: 'Adhesión de Jujuy a la Ley Yolanda.',
        format: 'PDF',
        href: 'assets/normativa/ley-6222.pdf',
      },
      {
        title: 'Ley Provincial N.º 6.316',
        description: 'Compromiso escolar de cuidado y protección del ambiente (5 de junio).',
        format: 'PDF',
        href: 'assets/normativa/ley-6316.pdf',
      },
      {
        title: 'Ley Provincial N.º 6.105',
        description: 'Ley de Educación Ambiental de Jujuy.',
        format: 'PDF',
        href: 'assets/normativa/ley-6105.pdf',
      },
      {
        title: 'Ley Provincial N.º 6.403',
        description: 'Modificatoria de la Ley N.º 5.954 de Gestión Integral de RSU.',
        format: 'PDF',
        href: 'assets/normativa/ley-6403.pdf',
      },
    ],
  },
  {
    title: 'Planes y programas provinciales',
    items: [
      {
        title: 'Plan Provincial de Educación Ambiental para el Sistema Educativo de Jujuy',
        description: 'Plan de acción para la provincia de Jujuy.',
        format: 'PDF',
        href: 'assets/normativa/plan-provincial.pdf',
      },
      {
        title: 'Programa Escuelas Sustentables',
        description: 'Lineamientos y herramientas para comunidades educativas.',
        format: 'PDF',
      },
    ],
  },
];

export const WORKSHOP_PHOTOS: readonly GalleryImage[] = [
  {
    src: 'assets/workshops/taller-1.jpg',
    alt: 'Afiche de trabajo colectivo con propuestas sobre comunicación y educación ambiental.',
  },
  {
    src: 'assets/workshops/taller-2.jpg',
    alt: 'Participantes trabajando en grupos con afiches y notas adhesivas en una biblioteca.',
  },
  {
    src: 'assets/workshops/taller-3.jpg',
    alt: 'Participantes mostrando el afiche elaborado durante el taller.',
  },
  {
    src: 'assets/workshops/taller-4.jpg',
    alt: 'Presentación del objetivo de la Estrategia de Educación Ambiental para GIRSU.',
  },
  {
    src: 'assets/workshops/taller-5.jpg',
    alt: 'Exposición de la Estrategia Provincial de Educación Ambiental GIRSU.',
  },
  {
    src: 'assets/workshops/taller-6.jpg',
    alt: 'Intercambio de propuestas entre participantes y facilitadoras del taller.',
  },
];
