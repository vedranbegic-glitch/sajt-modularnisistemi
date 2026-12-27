export interface UvcCategory {
  id: string;
  number: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  applications: string[];
  highlights: string[];
  primaryImage: string;
  primaryAlt: string;
  secondaryImages: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface LabComparisonRow {
  parameter: string;
  method: string;
  beforeUv: string;
  afterUv: string;
  reduction: string;
}

export const UVC_CATEGORIES: UvcCategory[] = [
  {
    id: 'uv-c-tuneli',
    number: '01',
    code: 'UV-TUNNEL · 253,7 nm',
    title: 'UV-C tuneli za dezinfekciju na transportnim trakama',
    subtitle: 'Kontinualna površinska obrada sirovina i ambalaže bez hemikalija i termičkog oštećenja.',
    description:
      'Inox UV-C tuneli projektovani prema širini i brzini vašeg transportera. Namenjeni su mikrobiološkoj redukciji na površini voća, povrća, pekarskih i mlečnih proizvoda, kao i za sterilizaciju folija, gajbica, tegli i poklopaca pre ulaska u čistu zonu.',
    applications: ['Prehrambena industrija', 'Prerada voća i povrća', 'Ambalažne linije', 'Pekarska i konditorska industrija'],
    highlights: [
      'Proračun UV-C doze (mJ/cm²) prema brzini trake i ciljnom mikroorganizmu',
      'Kućište od nerđajućeg čelika AISI 304 sa zaštitnim ekranima protiv rasipanja zračenja',
      'Suva, hladna dezinfekcija bez rezidua, vlage i promene organoleptičkih svojstava',
    ],
    primaryImage: '/images/uv-c/uv-c-tunel-na-transporteru.webp',
    primaryAlt: 'Inox UV-C tunel za dezinfekciju na industrijskoj transportnoj traci',
    secondaryImages: [],
  },
  {
    id: 'industrijski-uv-c-moduli',
    number: '02',
    code: 'UV-SMART · LINIJSKA INTEGRACIJA',
    title: 'Industrijski UV-C moduli za mašine za punjenje i pakovanje',
    subtitle: 'Kompaktni moduli visokog intenziteta za direktnu ugradnju na postojeće proizvodne mašine.',
    description:
      'UV-Smart industrijski moduli konstruisani su za integraciju iznad čašica, zatvarača, dozirnih glava, folija i radnih zona na rotacionim i linearnim punilicama. Omogućavaju lokalizovanu UV-C barijeru upravo u kritičnoj tački punjenja i zatvaranja proizvoda.',
    applications: ['Rotacione i linearne punilice', 'Termoformirke i pakerice', 'Sterilizacija čašica i poklopaca', 'Mlekare i punionice pića'],
    highlights: [
      'Kompaktno inox kućište prilagođeno montaži u skučenim zonama mašine',
      'Reflektorska optika za usmereno zračenje na zonu doziranja ili zatvaranja',
      'Jednostavno povezivanje sa PLC automatikom i sigurnosnim prekidačima linije',
    ],
    primaryImage: '/images/uv-c/uv-smart-proizvodna-linija.webp',
    primaryAlt: 'UV-Smart industrijski UV-C moduli integrisani na mašinu za punjenje i pakovanje',
    secondaryImages: [
      {
        src: '/images/uv-c/uv-smart.webp',
        alt: 'UV-Smart kompaktni industrijski UV-C modul od nerđajućeg čelika',
        caption: 'UV-Smart modul za ugradnju na mašine',
      },
    ],
  },
  {
    id: 'zatvoreni-protocni-uv-c-uredjaji',
    number: '03',
    code: 'UV-G 200 & UV-HUNTER · RAD U PRISUSTVU LJUDI',
    title: 'Zatvoreni protočni UV-C uređaji za dezinfekciju vazduha u prisustvu ljudi',
    subtitle: 'Kontinuirana recirkulacija i sterilizacija vazduha 24/7 bez izlaganja osoblja i proizvoda direktnom UV zračenju.',
    description:
      'Vazduh se ventilatorom uvlači u potpuno zatvorenu refleksionu komoru visokog UV-C intenziteta gde se uništavaju spore plesni, bakterije i virusi, a zatim vraća u prostor. Program obuhvata industrijske inox cilindrične modele UV-G 200 za komore zrenja i pogone, kao i zidni model UV-Hunter za laboratorije, kancelarije i zdravstvene prostore.',
    applications: ['Komore za zrenje i sušenje sira', 'Proizvodne hale sa radnicima', 'Laboratorije i ordinacije', 'Hladnjače i magacini hrane'],
    highlights: [
      '100% bezbedan neprekidan rad u prisustvu zaposlenih i osetljivih namirnica',
      'Dokazana redukcija spora plesni u vazduhu od 99,00% u komori zapremine 530 m³ (AD Imlek)',
      'Inox industrijska izvedba (UV-G 200) i tiha arhitektonska zidna izvedba (UV-Hunter)',
    ],
    primaryImage: '/images/uv-c/uv-g-200-komora-za-zrenje.webp',
    primaryAlt: 'Inox protočni uređaj UV-G 200 u komori za zrenje i sušenje sira',
    secondaryImages: [
      {
        src: '/images/uv-c/uv-hunter.webp',
        alt: 'UV-Hunter zidni zatvoreni protočni UV-C uređaj za dezinfekciju vazduha u prisustvu ljudi',
        caption: 'UV-Hunter — zidni protočni uređaj',
      },
      {
        src: '/images/uv-c/uv-g-200.webp',
        alt: 'UV-G 200 cilindrični inox uređaj za kontinualnu dezinfekciju vazduha',
        caption: 'UV-G 200 — industrijski inox model',
      },
      {
        src: '/images/uv-c/uv-g-200-montaza.webp',
        alt: 'Plafonska montaža uređaja UV-G 200 u industrijskoj komori',
        caption: 'Plafonska ugradnja u komori',
      },
    ],
  },
  {
    id: 'direktne-uv-c-lampe-i-mobilni-tornjevi',
    number: '04',
    code: 'UV-DIRECT · UV-FOCUS · UV-MOBIL',
    title: 'Plafonske i zidne direktne UV-C lampe i mobilni vertikalni tornjevi',
    subtitle: 'Intenzivna direktna dezinfekcija površina i vazduha između smena, tokom noći ili po zonama.',
    description:
      'Direktni UV-C sistemi (UV-Direct i usmereni reflektorski UV-Focus) montiraju se na plafon ili zidove proizvodnih sala za dubinsku sterilizaciju radnih stolova, opreme i vazduha kada u prostoru nema ljudi. Mobilni vertikalni UV-C toranj na točkićima (UV-Mobil) omogućava fleksibilnu 360° dezinfekciju više prostorija jednim uređajem.',
    applications: ['Pauze između smena u pogonima', 'Mesna i mlekarska industrija', 'Čiste sobe i pakovnice', 'Bolničke i laboratorijske prostorije'],
    highlights: [
      'Plafonske i zidne armature od inoxa otporne na industrijske uslove',
      'Usmereni parabolični reflektori (UV-Focus) za ciljano zračenje radnih površina',
      'Mobilni toranj na točkićima (UV-Mobil) sa zaštitnim okvirom za brzu promenu lokacije',
    ],
    primaryImage: '/images/uv-c/industrijska-instalacija.webp',
    primaryAlt: 'Plafonska instalacija direktnih UV-C lampi u prehrambenom proizvodnom pogonu',
    secondaryImages: [
      {
        src: '/images/uv-c/uv-mobil.webp',
        alt: 'UV-Mobil vertikalni mobilni UV-C toranj na točkićima',
        caption: 'UV-Mobil — vertikalni toranj 360°',
      },
      {
        src: '/images/uv-c/uv-direct.webp',
        alt: 'UV-Direct direktna zidna i plafonska UV-C baktericidna lampa',
        caption: 'UV-Direct — plafonska/zidna armatura',
      },
      {
        src: '/images/uv-c/uv-focus.webp',
        alt: 'UV-Focus direktna UV-C lampa sa usmerenim reflektorom',
        caption: 'UV-Focus — usmereni reflektor',
      },
    ],
  },
  {
    id: 'hvac-uv-c-sistemi',
    number: '05',
    code: 'UV MODUL AIR · HVAC & ČISTE SOBE',
    title: 'HVAC UV-C sistemi za ventilacione kanale i čiste sobe',
    subtitle: 'Sterilizacija vazdušne struje u klima-komorama, razvodnim kanalima i HEPA H14 plafonima.',
    description:
      'UV Modul Air sekcije ugrađuju se direktno u centralne ventilacione kanale i klima-komore (AHU), sprečavajući razvoj biofilma na izmenjivačima i širenje mikroorganizama kroz ventilaciju. Za najzahtevnije prostore razvijamo kombinovana rešenja sa apsolutnim HEPA H14 filterima za operacione sale, farmaciju, mlekare i aseptične pogone.',
    applications: ['Centralni HVAC kanali i klima-komore', 'Operacione sale i bolnice (HEPA H14)', 'Farmaceutski pogoni i čiste sobe', 'Mlekare i industrijska ventilacija'],
    highlights: [
      'Modularni inox nosači UV-C cevi prilagođeni preseku ventilacionog kanala i protoku (m³/h)',
      'Sprečavanje kontaminacije ubačenog vazduha i taloženja plesni u kanalima',
      'Specijalna čistoprostorna rešenja u kombinaciji sa laminarnim HEPA H14 filtriranjem',
    ],
    primaryImage: '/images/uv-c/uv-modul-air-ugradnja-u-ventilacioni-kanal.webp',
    primaryAlt: 'UV Modul Air ugrađen u centralni HVAC ventilacioni kanal',
    secondaryImages: [
      {
        src: '/images/uv-c/uv-modul-air.webp',
        alt: 'UV Modul Air inox baterija UV-C lampi za klima komore i kanale',
        caption: 'UV Modul Air — kanalski modul',
      },
      {
        src: '/images/uv-c/uv-modul-air-operaciona-sala-hepa-h14.webp',
        alt: 'Integracija UV-C sistema i HEPA H14 filtracije za operacione sale i čiste sobe',
        caption: 'Čiste sobe i operacione sale (HEPA H14)',
      },
    ],
  },
];

export const IMLEK_PROOF = {
  badge: 'TERENSKI DOKAZ · MLEKARSKA INDUSTRIJA',
  client: 'AD Imlek — Mlekara Zaječar',
  facility: 'Komora za sušenje i zrenje sira · zapremina 530 m³',
  device: 'Zatvoreni protočni uređaj UV-G 200',
  metric: '99,00%',
  metricLabel: 'redukcija kolonija plesni u vazduhu',
  summary:
    'Kontinuirani rad aparata UV-G 200 u kontrolisanim uslovima zrenja i sušenja sira eliminisao je 99,00% prisutnih kolonija plesni u vazduhu komore od 530 m³, bez štetnog uticaja na proces zrenja i zaposlene — potvrđeno zvaničnim mišljenjem menadžera proizvodnje.',
  pdfHref: '/dokumentacija/uv-c/misljenje-ad-imlek-uv-g-200.pdf',
  pdfLabel: 'Zvanično mišljenje — AD Imlek (PDF)',
};

export const INVITRO_LAB_PROOF = {
  badge: 'AKREDITOVANA LABORATORIJA · SRPS ISO/IEC 17025',
  labName: 'In vitro LAB d.o.o. Šabac (ATC akreditacija br. 01-426)',
  sampleInfo: 'Uporedni izveštaji o ispitivanju br. 622 (pre UV tretmana) i br. 624 (posle UV tretmana) na uzorku sečene crvene paprike',
  rows: [
    {
      parameter: 'Koliformni mikroorganizmi (30°C)',
      method: 'ISO 4832',
      beforeUv: '5.400 CFU/g',
      afterUv: '670 CFU/g',
      reduction: '-87,6%',
    },
    {
      parameter: 'Enterobacteriaceae',
      method: 'SRPS ISO 21528-2',
      beforeUv: '34.000 CFU/g',
      afterUv: '4.900 CFU/g',
      reduction: '-85,6%',
    },
    {
      parameter: 'Ukupan broj mikroorganizama (30°C)',
      method: 'SRPS EN ISO 4833-1',
      beforeUv: '270.000 CFU/g',
      afterUv: '89.000 CFU/g',
      reduction: '-67,0%',
    },
    {
      parameter: 'Kvasci i plesni',
      method: 'ISO 21527-2',
      beforeUv: '1.200 CFU/g',
      afterUv: '750 CFU/g',
      reduction: '-37,5%',
    },
  ] as LabComparisonRow[],
  pdfBeforeHref: '/dokumentacija/uv-c/izvestaj-in-vitro-lab-622-pre-uv.pdf',
  pdfBeforeLabel: 'Izveštaj 622 — Pre UV (PDF)',
  pdfAfterHref: '/dokumentacija/uv-c/izvestaj-in-vitro-lab-624-posle-uv.pdf',
  pdfAfterLabel: 'Izveštaj 624 — Posle UV (PDF)',
};

export const UVC_FAQ = [
  {
    question: 'Koja je razlika između zatvorenih protočnih i direktnih UV-C uređaja?',
    answer:
      'Zatvoreni protočni uređaji (UV-G 200, UV-Hunter) uvlače vazduh u potpuno zatvorenu inox komoru sa UV-C izvorima, pa mogu raditi 24 sata dnevno u prisustvu radnika i osetljivih prehrambenih proizvoda. Direktne UV-C lampe (UV-Direct, UV-Focus, UV-Mobil) zrače otvoreno na površine i vazduh, zbog čega se uključuju isključivo kada u prostoru nema ljudi (između smena, noću ili uz sigurnosne senzore).',
  },
  {
    question: 'Kako se dimenzioniše UV-C sistem prema zapremini prostora ili kapacitetu linije?',
    answer:
      'Kod dezinfekcije vazduha polazimo od zapremine prostorije (m³), broja izmena vazduha na sat, temperature, vlažnosti i ciljne mikrobiološke redukcije. Kod UV-C tunela i modula na linijama proračunavamo potrebnu površinsku UV-C dozu (mJ/cm²) na osnovu širine i brzine transportera (m/min), geometrije proizvoda i vremena ekspozicije.',
  },
  {
    question: 'Da li UV-C dezinfekcija ostavlja hemijske ostatke ili zagreva proizvod?',
    answer:
      'Ne. Germicidno UV-C zračenje talasne dužine 253,7 nm deluje isključivo fizički na DNK/RNK mikroorganizama, bez upotrebe hemikalija, ozona, vode ili toplote. Zbog toga je pogodno za sveže i sušeno povrće, začine, sir, pekarske proizvode i ambalažu.',
  },
  {
    question: 'Mogu li se UV-C moduli ugraditi na postojeću punilicu, transporter ili HVAC kanal?',
    answer:
      'Da. Kao inženjerski tim koji spaja 3D CAD projektovanje i izradu opreme, svaki UV-C tunel, UV-Smart modul ili HVAC sekciju prilagođavamo tačnim merama vaše postojeće mašine ili ventilacionog kanala — za klijente u Srbiji, Hrvatskoj, BiH, Crnoj Gori i Sloveniji.',
  },
];
