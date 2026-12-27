export interface CaseMediaItem {
  type: 'video' | 'image';
  label: string;
  caption: string;
  poster?: string;
  webm?: string;
  mp4?: string;
  src?: string;
  alt: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface CaseStudy3D {
  id: string;
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  tags: string[];
  leftMedia: CaseMediaItem;
  rightMedia: CaseMediaItem;
  extraImage?: {
    src: string;
    alt: string;
    label: string;
  };
  ctaHref: string;
  ctaLabel: string;
}

export interface IndustrialGalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

export const CASE_STUDIES_3D: CaseStudy3D[] = [
  {
    id: '01',
    slug: 'vakuum-glava-za-vadjenje-sira',
    kicker: 'PREHRAMBENA INDUSTRIJA · NAMENSKA MAŠINA',
    title: 'Vakuum glava za vađenje sira',
    subtitle: 'Od 3D CAD simulacije kretanja do pouzdanog rada u mlekarskom pogonu.',
    summary:
      'Razvoj pneumatsko-vakuumskog uređaja za automatsko vađenje blokova sira iz kalupa bez deformacije. Projektovan kompletan sklop sa opružnom kompenzacijom pritiska, higijenskom silikonskom zaptivkom i dvostrukim pneumatskim pogonom.',
    deliverables: [
      '3D CAD model kompletnog sklopa, nosećeg rama i pneumatskih cilindara',
      'Konstrukcija vakuum glave sa opružnim hodom i silikonskom zaptivnom usnom',
      'Kinematika kretanja, radionički crteži za CNC obradu i izrada funkcionalne mašine',
    ],
    tags: ['3D CAD simulacija', 'Pneumatika i vakuum', 'Inox / prehrambeni standard'],
    leftMedia: {
      type: 'video',
      label: '01A · 3D CAD SIMULACIJA',
      caption: 'SolidWorks studija sklopa, hoda cilindra i prihvata kalupa',
      webm: '/videos/3d-i-masine/vakuum-glava-3d-simulacija.webm',
      mp4: '/videos/3d-i-masine/vakuum-glava-3d-simulacija.mp4',
      poster: '/images/3d-i-masine/vakuum-glava-3d-simulacija-poster.webp',
      alt: '3D CAD simulacija rada vakuum glave za vađenje sira iz kalupa',
      aspect: 'landscape',
    },
    rightMedia: {
      type: 'video',
      label: '01B · STVARNI RAD U POGONU',
      caption: 'Realizovana vakuum glava tokom vađenja sira u proizvodnji',
      webm: '/videos/3d-i-masine/vakuum-glava-sir-rad.webm',
      mp4: '/videos/3d-i-masine/vakuum-glava-sir-rad.mp4',
      poster: '/images/3d-i-masine/vakuum-glava-rad-poster.webp',
      alt: 'Stvarni snimak rada vakuum glave za vađenje sira iz kalupa',
      aspect: 'portrait',
    },
    extraImage: {
      src: '/images/3d-i-masine/vakuum-glava-3d-presek.webp',
      alt: '3D CAD poprečni presek vakuum glave sa oprugama, vakuum priključkom i silikonskom zaptivkom',
      label: 'CAD PRESEK · UNUTRAŠNJA KONSTRUKCIJA GLAVE',
    },
    ctaHref: '/posaljite-upit/?oblast=projektovanje#forma',
    ctaLabel: 'Zatražite razvoj namenske mašine',
  },
  {
    id: '02',
    slug: 'spona-1mm-razvoj-i-alat-u-kini',
    kicker: 'RAZVOJ PROIZVODA · SERIJSKI ALAT U KINI',
    title: 'Spona 1 mm — razvoj proizvoda i alat u Kini',
    subtitle: '3D model i tehnička priprema kod nas, izrada kalupa za brizganje u Kini bez promašaja.',
    summary:
      'Kompletna konstrukciona razrada nivelacione spone od 1,0 mm za keramičarske sisteme: precizno definisana zona kontrolisanog smicanja, uglovi izlaženja iz kalupa i STEP dokumentacija spremna za više-gnezni alat za brizganje plastike.',
    deliverables: [
      'Parametarski 3D CAD model (STEP) prilagođen tehnologiji brizganja polimera',
      'Definisanje kritičnog preseka loma (1,0 mm), skupljanja materijala i ulivne grane',
      'Tehničko usaglašavanje sa alatnicom u Kini i provera nulte serije otpresaka',
    ],
    tags: ['STEP za alatnicu', 'Brizganje plastike', 'Tehnička priprema nabavke'],
    leftMedia: {
      type: 'image',
      label: '02A · 3D CAD MODEL PROIZVODA',
      caption: 'Precizna geometrija spone 1 mm pripremljena za izradu kalupa',
      src: '/images/3d-i-masine/spona-1mm-3d-model.webp',
      alt: '3D CAD render nivelacione spone 1 mm za izradu alata za brizganje',
      aspect: 'landscape',
    },
    rightMedia: {
      type: 'video',
      label: '02B · Brizgani otpresak sa grane',
      caption: 'Stvarni otpresak iz više-gneznog alata izrađenog u Kini po našem 3D modelu',
      webm: '/videos/3d-i-masine/spona-1mm-alat-kina.webm',
      mp4: '/videos/3d-i-masine/spona-1mm-alat-kina.mp4',
      poster: '/images/3d-i-masine/spona-1mm-alat-kina-poster.webp',
      alt: 'Video stvarnog brizganog otpreska spone 1 mm na ulivnoj grani iz alata u Kini',
      aspect: 'portrait',
    },
    ctaHref: '/tehnicka-priprema-nabavke/',
    ctaLabel: 'Pogledajte pripremu alata i nabavke',
  },
  {
    id: '03',
    slug: 'lepeza-za-kore-i-industrijske-linije',
    kicker: 'PROCESNA OPREMA · REKONSTRUKCIJA I LINIJE',
    title: 'Lepeza za kore i industrijske linije',
    subtitle: 'Redizajn kinematike transportera i razvoj procesne opreme za prehrambene pogone.',
    summary:
      'Inženjerski redizajn lepezastog transportera za ravnomerno širenje i vođenje tankih kora na liniji za pečenje, uz projektovanje kompletnih inox linija: punilica, tunelskih pasterizatora, procesnih sudova i mašina za pranje.',
    deliverables: [
      '3D sklop lepeze sa sistemom kaišnih vođica, koturova i podesivog postolja',
      'Kompletan paket DXF pozicija za lasersko sečenje i radionički crteži osovina',
      'Integracija u šire proizvodne linije (doziranje, termička obrada, pasterizacija)',
    ],
    tags: ['DXF / DWG dokumentacija', 'Transportni sistemi', 'Procesna inox oprema'],
    leftMedia: {
      type: 'image',
      label: '03A · 3D CAD SKLOP LEPEZE',
      caption: 'Konstrukcija nosećeg rama, remenica i divergentnih vođica',
      src: '/images/3d-i-masine/lepeza-za-kore-3d-model.webp',
      alt: '3D CAD model lepeze za transport i širenje kora u prehrambenoj industriji',
      aspect: 'landscape',
    },
    rightMedia: {
      type: 'video',
      label: '03B · STVARNI RAD NA LINIJI',
      caption: 'Kontinuirano vođenje testenih kora u realnim proizvodnim uslovima',
      webm: '/videos/3d-i-masine/lepeza-za-kore-rad.webm',
      mp4: '/videos/3d-i-masine/lepeza-za-kore-rad.mp4',
      poster: '/images/3d-i-masine/lepeza-za-kore-poster.webp',
      alt: 'Video rada lepeze za kore u stvarnom pogonu',
      aspect: 'portrait',
    },
    ctaHref: '/posaljite-upit/?oblast=projektovanje#forma',
    ctaLabel: 'Pošaljite zahtev za liniju ili sklop',
  },
];

export const INDUSTRIAL_GALLERY: IndustrialGalleryItem[] = [
  {
    id: '01',
    title: 'Automatska punilica i dozirni sklop',
    category: 'PUNJENJE I DOZIRANJE',
    description: 'Inox linija sa višestrukim dozirnim glavama i preciznim vođenjem ambalaže.',
    image: '/images/3d-i-masine/punilica-linija.webp',
    alt: 'Automatska inox punilica na industrijskoj liniji',
  },
  {
    id: '02',
    title: 'Linija za tegle i tunelski pasterizator',
    category: 'TERMIČKA OBRADA',
    description: 'Kontinualni transporter za staklenu ambalažu i tunelsku pasterizaciju u pogonu.',
    image: '/images/3d-i-masine/linija-za-tegle-pasterizator.webp',
    alt: 'Industrijska linija za tegle i tunelski pasterizator od prohroma',
  },
  {
    id: '03',
    title: 'Procesni sudovi i vakuum uparivači',
    category: 'PROCESNA OPREMA',
    description: 'Duplikatori, vakuum ukivači i sudovi sa mešačima za prehrambenu i hemijsku industriju.',
    image: '/images/3d-i-masine/procesni-sudovi.webp',
    alt: 'Inox procesni sudovi i vakuum uparivači sa komandnim ormarom',
  },
  {
    id: '04',
    title: 'Namenske inox mašine po zadatku',
    category: 'SPECIJALNE MAŠINE',
    description: 'Projektovanje i izrada nestandardnih uređaja prema kapacitetu i prostoru pogona.',
    image: '/images/3d-i-masine/namenska-inox-masina.webp',
    alt: 'Namenska inox mašina projektovana po meri proizvodnog pogona',
  },
  {
    id: '05',
    title: 'Industrijska linija za pripremu i pranje',
    category: 'PRERADA SIROVINE',
    description: 'Protočne kade, elevatori i sistemi za pranje voća i povrća od nerđajućeg čelika.',
    image: '/images/3d-i-masine/linija-za-pranje-i-preradu.webp',
    alt: 'Inox linija za pranje i preradu sirovina u prehrambenoj industriji',
  },
  {
    id: '06',
    title: 'Integrisana linija za punjenje i pakovanje',
    category: 'KOMPLETNE LINIJE',
    description: 'Povezivanje transportnih traka, dozatora i zatvarača u jedinstven proizvodni tok.',
    image: '/images/3d-i-masine/industrijska-linija-pakovanje.webp',
    alt: 'Integrisana industrijska linija za punjenje i pakovanje',
  },
];
