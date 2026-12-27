export interface ContactInfo {
  generalEmail: string;
  projectEmail: string;
  phone: string;
  phoneFormatted: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface EngineeringStep {
  number: string;
  title: string;
  description: string;
}

export interface SeoTopicGroup {
  category: string;
  keywords: string[];
}

export const SITE = {
  name: 'MODULARNI SISTEMI',
  tagline: 'OD 3D MODELA DO GOTOVOG SISTEMA.',
  url: 'https://modularnisistemi.com',
  domain: 'modularnisistemi.com',
  description: 'Projektovanje, 3D modelovanje i razvoj industrijskih rešenja, UV-C sistemi za dezinfekciju, inox kanalice po meri i čelične podkonstrukcije za Srbiju i region (HR, BiH, CG, SI).',
  philosophy: 'Ne prodajemo samo proizvod. Projektujemo rešenje prema zadatku i prostoru.',
  heroEyebrow: 'MODULARNI SISTEMI · INŽENJERING, 3D CAD I INDUSTRIJSKI SISTEMI',
  heroH1: 'Projektovanje, 3D modelovanje i razvoj industrijskih rešenja — od ideje i CAD modela do mašine, alata ili gotovog sistema.',
  heroSubtitle: 'Mašinsko projektovanje i 3D CAD dokumentacija (STEP/DXF/DWG), industrijski UV-C sistemi za dezinfekciju, inox odvodnjavanje po meri i modularne čelične konstrukcije.',
  primaryCtaText: 'POŠALJITE SKICU ILI ZADATAK',
  secondaryCtaText: 'POGLEDAJTE REALIZOVANE PROJEKTE',
};

export const CONTACT: ContactInfo = {
  generalEmail: 'kontakt@modularnisistemi.com',
  projectEmail: 'kontakt@modularnisistemi.com',
  phone: '+381 66 241 386',
  phoneFormatted: '+38166241386',
};

export const SOCIAL_LINKS = [
  'https://www.youtube.com/@modularnisistemi',
  'https://www.instagram.com/modularni_sistemi/',
  'https://www.tiktok.com/@modularnisistemi.com',
];

export const AREA_SERVED = [
  { '@type': 'Country', name: 'Srbija', identifier: 'RS' },
  { '@type': 'Country', name: 'Hrvatska', identifier: 'HR' },
  { '@type': 'Country', name: 'Crna Gora', identifier: 'ME' },
  { '@type': 'Country', name: 'Bosna i Hercegovina', identifier: 'BA' },
  { '@type': 'Country', name: 'Slovenija', identifier: 'SI' },
];

export const NAVIGATION: NavItem[] = [
  { label: 'Projektovanje i 3D modelovanje', href: '/projektovanje-i-3d-modelovanje/' },
  { label: 'Tehnička priprema nabavke', href: '/tehnicka-priprema-nabavke/' },
  { label: 'Proizvodi', href: '/proizvodi/' },
  { label: 'UV-C sistemi', href: '/uv-c-sistemi/' },
  { label: 'Inox odvodnjavanje', href: '/inox-sistemi-odvodnjavanja/' },
  { label: 'Modularne čelične podkonstrukcije', href: '/modularne-celicne-podkonstrukcije/' },
  { label: 'Fire Pit Grill', href: '/fire-pit-grill/' },
  { label: 'Galerija', href: '/galerija/' },
  { label: 'O nama', href: '/o-nama/' },
  { label: 'Partneri', href: '/partneri/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const ENGINEERING_STEPS: EngineeringStep[] = [
  {
    number: '01',
    title: 'Analiza geometrije i podloga',
    description: 'Analiza namene, raspoloživih crteža, geometrije i tehničkih zahteva konkretnog zadatka.',
  },
  {
    number: '02',
    title: 'Projektovanje i 3D modelovanje',
    description: 'Razrada 3D modela, konstrukcije, spojeva i mehanizama prema usaglašenim zahtevima.',
  },
  {
    number: '03',
    title: 'Tehnička razrada i priprema',
    description: 'Priprema modela i tehničkih detalja potrebnih za proveru rešenja i dalju realizaciju.',
  },
  {
    number: '04',
    title: 'Izrada i realizacija',
    description: 'Izrada proizvoda iz naših programa prema usaglašenoj konstrukciji i zahtevima primene.',
  },
];

export const SEO_TOPICS: SeoTopicGroup[] = [
  {
    category: 'Brand',
    keywords: ['modularni sistemi', 'modularni sistemi Srbija'],
  },
  {
    category: 'Inox odvodnjavanje',
    keywords: [
      'inox kanalice',
      'inox linijske kanalice',
      'linijske kanalice',
      'inox odvodnjavanje',
      'inox kanalice za bazen',
      'linijska drenaža',
      'inox kanalice po meri',
    ],
  },
  {
    category: 'Modularne čelične podkonstrukcije',
    keywords: [
      'modularne čelične podkonstrukcije',
      'čelične podkonstrukcije',
      'modularna čelična konstrukcija',
      'čelična podkonstrukcija za terasu',
      'čelični podesti i platforme',
    ],
  },
  {
    category: 'Fire Pit Grill',
    keywords: [
      'Fire Pit Grill',
      'čelično ložište',
      'spoljašnje ložište i roštilj',
    ],
  },
  {
    category: 'Projektovanje i 3D modelovanje',
    keywords: [
      'projektovanje i 3D modelovanje',
      '3D modelovanje proizvoda',
      'projektovanje konstrukcija',
      'konstrukcija i mehanizmi',
    ],
  },
];
