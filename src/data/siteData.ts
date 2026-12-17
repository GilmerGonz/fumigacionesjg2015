export type PageRoute = 'inicio' | 'servicios' | 'nosotros' | 'cobertura' | 'contacto';

export interface NavigationItem {
  id: PageRoute;
  label: string;
  path: string;
}

export const WHATSAPP_URL = 'https://wa.link/83pr7p';
export const INSTAGRAM_URL = 'https://www.instagram.com/fumigacionesjg2015/';

export const SITE_IMAGES = {
  logo: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBK4FxzcdxhLl8ggE9USULR-PTCBoJoQcUNOAe03QpOtBdGw2nWc5Op_e7FpkUH2C3Ou53Lqrnqrr783no3Z-byiWuRAtzGJ-l6R6Lrr5-Ri0gG0uH-hymifV21DYZYGyHVQamDvqhn35Pq_C1FEgyzbaPCDUHFin8K6dUkvW0qTuB4FaNL8_GzUv3x7PdIu8Nj7uJEh4H4LN7Iwarp3t2dzL3ZRHNf2vr_xFhgR3Fyt5Ey7aoGj7UVj6o',
    alt: 'Servicios J & G 2015 C.A. — Salud Pública e Higiene Industrial',
  },
  heroTechnician: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC8J0v-w-0x6s2R7V5a4jPhpkWjQF5SlIsZfnG0O7NQnfn0oI73jbMoxfZOez-Pcncw-xZVLpTCE2mlepVoh4MYT-GSt3OS0jSY84PprGYfLHhxDopQvAh64JAETIbPgjBK_7sHGmbGkUPYE3XCK1NbPvuAJLT5-a3_nrnNxeIVE1KANKC_ZH7CThP7di8I5EKkEzxcuF8UYzedgAKG2y27pMy7mb8Bptz8zPfK5EiRvqFOlsvBQcuCMA',
    alt: 'Técnico profesional de Servicios J & G 2015 C.A. realizando control de plagas con equipo de protección',
  },
  serviceResidential: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCTM3ZzgeY9moxczeZu9W4vLL_uZGqg7ErVqXAWWA7mGisRp4Zy34gno4MItmzGf0Z4dtma86OKUQx2RH4_0z279Gbfsx4MXti_tbA6n9a_fiPQARXyDr47B-WfYV62fKvVu9VWF2KCfGuk2CZwZn6pB8ND3hqxXBuEZbuB_WElyzRRjRmmmoknZ0N8hIgv9bnSZ2jR2f5gnVYW6LFrSnnaQG2Ezvrq_01tjbvGULKjx4JcPjsj8kcU_Im1AKo',
    alt: 'Técnico profesional realizando control de plagas en entorno residencial',
  },
  serviceCommercial: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDTTnA9Q12Via39dsYu7jqQuX-PndQ_I_LlpcT0HVBidX_jjbHnkRO_rK_xhWYx9rM_SgAp3g2TRlmdInnwbSyVyu_Wxe9N9QU4xes2vBPbxs-pMgHRWMjSOaTAMBW8wJuF4i5xxoec-KEazGnjczg7f4wyna7SkSYnuJtHhHzTTY-0J13LWEv6viL9z2fw_LaUSQkfHqsvde3Vai5e8QNXUYJ5GDgCuSOlwfMjFvcw1YXccF7frjKgaXdLrg',
    alt: 'Profesional realizando inspección de control de plagas en establecimiento comercial',
  },
  serviceIndustrial: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC4xIYXNRJ-Uk-8ukp0weLwJN2rIAlKBG6sBTdyciklQ61CwbEzjHWtOXP-jptR4NkUrk_McXxtet3hlO085v9-F1KGW5HNiprCVkziejJKnoeR5QcSXbctq_QraFOHlj5yxNNSptVbnDhMDiFtZ6x9-VGXEKtPaMJ0XIIrsGacWh_rOUtljVbxVbg9-wLL0E84Ol7dQg3b6rsC5Q3zMA2go8HCCzASegHlWcGs7VNEij9HApc2vQmcuHAmIw',
    alt: 'Técnico con equipo de protección realizando inspección en instalación industrial',
  },
  institutionalInspection: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDczVsLEaYvqHr7rqgYNJDyaWmPO-jQzPhPZbbuvg3cnDbJEpw5AeUx7YLB0NjvVXTY_oSjuYf8_EOiZdn2hnd2kc_ol-3MMwvIEmloWcelFGWpYLHsDgo5vY928qOuyt_ZVk4uSQlmg-FI8GIzQVEqM9FqMBNYoEN3M88A4s7NEsFJCWG3UZmfl0S30hUYtyO9so7XlqADES9PzMuQ96LuaplMkvhoE_xo3xLphqFMTlSy76A3O19fBVCeE3jrCGSn',
    alt: 'Especialista en salud pública e higiene industrial realizando inspección',
  },
} as const;

export const NAV_ITEMS: NavigationItem[] = [
  { id: 'inicio', label: 'Inicio', path: '/' },
  { id: 'servicios', label: 'Servicios', path: '/servicios' },
  { id: 'nosotros', label: 'Nosotros', path: '/nosotros' },
  { id: 'cobertura', label: 'Cobertura', path: '/cobertura' },
  { id: 'contacto', label: 'Contacto', path: '/contacto' },
];

export const PAGE_TITLES: Record<PageRoute, string> = {
  inicio: 'Inicio — Servicios J & G 2015 C.A.',
  servicios: 'Servicios — Servicios J & G 2015 C.A.',
  nosotros: 'Nosotros — Servicios J & G 2015 C.A.',
  cobertura: 'Cobertura — Servicios J & G 2015 C.A.',
  contacto: 'Contacto — Servicios J & G 2015 C.A.',
};

export interface ServiceSummary {
  id: 'residencial' | 'comercial' | 'industrial';
  code: string;
  sectorLabel: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  image: {
    src: string;
    alt: string;
  };
  facilities: string[];
  benefits: string[];
}

export const SERVICES: ServiceSummary[] = [
  {
    id: 'residencial',
    code: '01 — RESIDENCIAL',
    sectorLabel: '01 — SECTOR RESIDENCIAL',
    title: 'Control de plagas residencial.',
    shortTitle: 'Control de plagas residencial',
    shortDescription:
      'Servicios orientados a viviendas, apartamentos y espacios domésticos que requieren atención profesional para el control de plagas.',
    fullDescription:
      'Servicios orientados a viviendas, apartamentos y espacios domésticos que requieren atención profesional para mantener condiciones adecuadas de higiene y tranquilidad.',
    image: SITE_IMAGES.serviceResidential,
    facilities: ['Viviendas unifamiliares', 'Apartamentos', 'Áreas comunes domésticas'],
    benefits: [
      'Cuidado de la higiene del hogar',
      'Tranquilidad para los habitantes',
      'Atención técnica profesional',
    ],
  },
  {
    id: 'comercial',
    code: '02 — COMERCIAL',
    sectorLabel: '02 — SECTOR COMERCIAL',
    title: 'Control de plagas comercial.',
    shortTitle: 'Control de plagas comercial',
    shortDescription:
      'Soluciones para establecimientos, locales, oficinas y diferentes espacios comerciales.',
    fullDescription:
      'Soluciones dirigidas a establecimientos, locales, oficinas y espacios de atención al público que requieren resguardar sus condiciones sanitarias y operativas.',
    image: SITE_IMAGES.serviceCommercial,
    facilities: ['Locales y comercios', 'Oficinas corporativas', 'Establecimientos comerciales'],
    benefits: [
      'Resguardo de condiciones sanitarias',
      'Continuidad operativa del negocio',
      'Empresa avalada por Sanidad',
    ],
  },
  {
    id: 'industrial',
    code: '03 — INDUSTRIAL',
    sectorLabel: '03 — SECTOR INDUSTRIAL',
    title: 'Control de plagas industrial.',
    shortTitle: 'Control de plagas industrial',
    shortDescription:
      'Servicios dirigidos a instalaciones industriales, almacenes y espacios de actividad productiva.',
    fullDescription:
      'Servicios enfocados en instalaciones industriales, almacenes y espacios de actividad productiva que demandan orden sanitario e higiene industrial.',
    image: SITE_IMAGES.serviceIndustrial,
    facilities: ['Instalaciones industriales', 'Almacenes y depósitos', 'Áreas de actividad productiva'],
    benefits: [
      'Protección de instalaciones',
      'Entorno adecuado para trabajadores',
      'Enfoque de higiene industrial',
    ],
  },
];

export interface CityCoverage {
  id: 'barquisimeto' | 'caracas';
  name: string;
  regionShort: string;
  regionFull: string;
  detail: string;
}

export const COVERAGE_CITIES: CityCoverage[] = [
  {
    id: 'barquisimeto',
    name: 'BARQUISIMETO',
    regionShort: 'Lara, Venezuela',
    regionFull: 'Estado Lara, Venezuela.',
    detail: 'Atención residencial, comercial e industrial.',
  },
  {
    id: 'caracas',
    name: 'CARACAS',
    regionShort: 'Distrito Capital, Venezuela',
    regionFull: 'Distrito Capital, Venezuela.',
    detail: 'Atención residencial, comercial e industrial.',
  },
];
