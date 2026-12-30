export type Lang = 'fr' | 'en';
export type Bilingual = { fr: string; en: string };
export const services = [
  {
    id: 'web',
    title: { fr: 'Applications web et mobiles', en: 'Web & Mobile Apps' },
    text: {
      fr: 'Vos applications web et mobiles sur mesure, conçues pour vos usages métier. Des interfaces intuitives, rapides et accessibles. Des API robustes pour connecter vos outils et vos données. Architecture et urbanisation de vos applications, de la conception à la mise en production.',
      en: 'Tailored web and mobile applications built around your business needs. Intuitive, fast, and accessible interfaces. Robust APIs connecting your tools and data. Application and systems architecture, from design to production.',
    },
    tags: ['UI/UX', 'Android · iOS', 'API · System Design'],
  },
  {
    id: 'embedded',
    title: { fr: 'Systèmes embarqués & IoT', en: 'Embedded Systems & IoT' },
    text: {
      fr: 'Vos logiciels embarqués et objets connectés, du prototype à la production. Des équipements reliés à votre système d’information. Des données collectées et supervisées en temps réel. Nous développons des solutions fiables, adaptées aux contraintes de votre matériel.',
      en: 'Your embedded software and connected devices, from prototype to production. Equipment linked to your business systems. Data collected and monitored in real time. We build reliable solutions tailored to your hardware constraints.',
    },
    tags: ['Rust · Kotlin', 'ARM · ESP32', 'Linux · Yocto'],
  },
  {
    id: 'cloud-ai',
    title: { fr: 'Cloud & IA', en: 'Cloud & AI' },
    text: {
      fr: 'Votre cloud privé d’entreprise souverain, hébergé dans l’UE. Vos applications déployées automatiquement depuis Git. Nous intégrons également vos solutions d’IA et automatisons leur mise en production.',
      en: 'Your sovereign private enterprise cloud, hosted in the EU. Your applications deployed automatically from Git. We also integrate your AI solutions and automate delivery.',
    },
    tags: ['Dedicated Servers', 'DevOps · CI/CD', 'Machine Learning · AI'],
  },
] as const;
export type Service = (typeof services)[number];
export const applicationService = {
  id: 'applications-sur-mesure',
  name: {
    fr: 'Applications sur mesure',
    en: 'Tailored applications',
  },
  description: {
    fr: 'De l’idée à la mise en production, Swirl développe vos applications sur mesure et les héberge dans un cloud privé. Des solutions fiables, performantes et pensées pour durer.',
    en: 'From idea to launch, Swirl builds tailored applications and hosts them in a private cloud. Reliable, high-performing solutions built to last.',
  },
};
export const projects = [
  {
    id: 'cacib',
    client: 'Crédit Agricole CIB',
    sector: 'finance',
    date: '2025 — 2026',
    title: {
      fr: 'Transformer les calculs en décisions.',
      en: 'Turning calculations into decisions.',
    },
    text: {
      fr: 'Rendre les résultats des calculs XVA exploitables et offrir une vue claire de leur traitement.',
      en: 'Make XVA calculation results usable and provide a clear view of how they are processed.',
    },
    tags: {
      fr: ['XVA', 'Intelligence artificielle', 'Supervision'],
      en: ['XVA', 'Artificial intelligence', 'Monitoring'],
    },
  },
  {
    id: 'enedis',
    client: 'Enedis',
    sector: 'energy',
    date: '2024 — 2025',
    title: {
      fr: 'Des compteurs qui communiquent.',
      en: 'Connecting the next generation of meters.',
    },
    text: {
      fr: 'Connecter et superviser une nouvelle génération de compteurs adaptés aux usages électriques professionnels.',
      en: 'Connect and monitor a new generation of electricity meters for business use.',
    },
    tags: {
      fr: ['Objets connectés', 'Systèmes embarqués', 'Supervision'],
      en: ['Connected devices', 'Embedded systems', 'Monitoring'],
    },
  },
  {
    id: 'bpce',
    client: 'BPCE / Natixis',
    sector: 'finance',
    date: '2022 — 2024',
    title: {
      fr: 'L’assurance, avec moins d’obstacles.',
      en: 'Taking friction out of insurance.',
    },
    text: {
      fr: 'Des parcours de souscription conçus pour faciliter l’accès à 3 familles de produits : assurance-vie, prévoyance et épargne retraite.',
      en: 'Insurance application journeys covering 3 product families: life insurance, protection, and retirement savings.',
    },
    tags: {
      fr: ['Parcours client', 'Sécurité des accès', 'Applications web'],
      en: ['Customer journeys', 'Access security', 'Web applications'],
    },
  },
  {
    id: 'sg',
    client: 'Société Générale',
    sector: 'finance',
    date: '2020 — 2022',
    title: {
      fr: 'Mieux voir pour mieux financer.',
      en: 'Clearer data for financing decisions.',
    },
    text: {
      fr: 'Factoring : associer les données financières et les outils de scoring pour éclairer les décisions de financement des créances.',
      en: 'Factoring: bring financial data and scoring tools together to inform receivables financing decisions.',
    },
    tags: {
      fr: ['Factoring', 'Scoring', 'Gestion des accès'],
      en: ['Factoring', 'Scoring', 'Access management'],
    },
  },
  {
    id: 'allianz',
    client: 'Allianz Trade',
    sector: 'finance',
    date: '2019 — 2020',
    title: {
      fr: 'Faire avancer l’assurance-crédit.',
      en: 'Moving credit insurance forward.',
    },
    text: {
      fr: 'Moderniser les outils de gestion des offres commerciales, des contrats et des flux financiers de l’assurance-crédit.',
      en: 'Modernize the tools behind credit insurance offers, contracts, and financial flows.',
    },
    tags: {
      fr: ['Applications métier', 'Modernisation', 'Automatisation'],
      en: ['Business applications', 'Modernization', 'Automation'],
    },
  },
  {
    id: 'cdc',
    client: 'Caisse des Dépôts',
    sector: 'finance',
    date: '2018 — 2019',
    title: {
      fr: 'La banque à portée de clic.',
      en: 'Banking within easy reach.',
    },
    text: {
      fr: 'Réunir 3 services essentiels dans un portail : virements, prêts en ligne et messagerie sécurisée.',
      en: 'Bring 3 essential services into one portal: transfers, online loans, and secure messaging.',
    },
    tags: {
      fr: ['Banque en ligne', 'Dématérialisation', 'Parcours client'],
      en: ['Online banking', 'Digital services', 'Customer journeys'],
    },
  },
  {
    id: 'bouygues',
    client: 'Bouygues Construction',
    sector: 'industry',
    date: '2016 — 2018',
    title: {
      fr: 'Garder le cap sur chaque chantier.',
      en: 'Keeping construction projects on track.',
    },
    text: {
      fr: 'Suivre l’avancement des chantiers, les contrats, les risques et les documents : des outils pensés pour les besoins du terrain.',
      en: 'Track construction progress, contracts, risks, and documents with tools built around the needs of construction sites.',
    },
    tags: {
      fr: ['Suivi de chantier', 'Gestion documentaire', 'Applications métier'],
      en: [
        'Construction tracking',
        'Document management',
        'Business applications',
      ],
    },
  },
  {
    id: 'idemia',
    client: 'IDEMIA',
    sector: 'industry',
    date: '2015 — 2016',
    title: {
      fr: 'Un code confidentiel, un envoi protégé.',
      en: 'A private code, delivered securely.',
    },
    text: {
      fr: 'Permettre l’envoi de codes PIN par SMS avec une authentification renforcée et une protection dédiée aux données sensibles.',
      en: 'Enable PIN delivery by SMS with strong authentication and protections for sensitive data.',
    },
    tags: {
      fr: ['Cybersécurité', 'Authentification', 'Messagerie'],
      en: ['Cybersecurity', 'Authentication', 'Messaging'],
    },
  },
  {
    id: 'ingenico',
    client: 'Ingenico',
    sector: 'industry',
    date: '2015',
    title: {
      fr: 'Garder un œil sur les terminaux de paiement.',
      en: 'Keeping payment terminals in view.',
    },
    text: {
      fr: 'Réunir la supervision et l’administration des terminaux de paiement dans un même point de contrôle.',
      en: 'Bring payment terminal monitoring and administration together in one place.',
    },
    tags: {
      fr: ['Paiement', 'Supervision', 'Administration web'],
      en: ['Payments', 'Monitoring', 'Web administration'],
    },
  },
  {
    id: 'engie',
    client: 'ENGIE',
    sector: 'energy',
    date: '2013 — 2015',
    title: {
      fr: 'L’énergie, plus simple au quotidien.',
      en: 'Making everyday energy easier.',
    },
    text: {
      fr: 'Électricité et gaz : simuler un tarif, souscrire et gérer son contrat depuis un même portail.',
      en: 'Electricity and gas: estimate a rate, sign up, and manage your contract through one portal.',
    },
    tags: {
      fr: ['Portail client', 'Souscription en ligne', 'Personnalisation'],
      en: ['Customer portal', 'Online sign-up', 'Personalization'],
    },
  },
] as const;
export type Project = (typeof projects)[number];
// Sector groups for the case-study hub.
export const sectors = [
  {
    id: 'finance',
    anchor: { fr: 'banque-assurance', en: 'banking-insurance' },
    label: { fr: 'Banque & assurance', en: 'Banking & insurance' },
  },
  {
    id: 'energy',
    anchor: { fr: 'energie', en: 'energy' },
    label: { fr: 'Énergie', en: 'Energy' },
  },
  {
    id: 'industry',
    anchor: { fr: 'industrie-services', en: 'industry-services' },
    label: { fr: 'Industrie & services', en: 'Industry & services' },
  },
] as const satisfies readonly {
  id: Project['sector'];
  anchor: Bilingual;
  label: Bilingual;
}[];
export const partners = [
  'Capgemini',
  'Akka Technologies',
  'Niji',
  'Consult IT',
  'Inetum',
  'CodeWorks',
  'Lukla Group',
  'Ossia Conseil',
  'Werin Group',
];
