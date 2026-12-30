import type { Bilingual, Lang } from './portfolio.ts';
import {
  productPagePath,
  productPath,
  resourcesPath,
  type ProductPage,
} from './site.ts';

// Everything about Swirl Cloud, grouped by what a visitor wants to do: discover
// the product, then check security, sovereignty and regulatory guides. Full
// operator and API documentation is referenced in the Cloud Console
// (/console/docs/).
interface CloudLink {
  label: Bilingual;
  text: Bilingual;
  href: (lang: Lang) => string;
}
interface CloudGroup {
  id: string;
  label: Bilingual;
  links: CloudLink[];
}

const page = (id: ProductPage) => (lang: Lang) => productPagePath(id, lang);

export const cloudGroups: CloudGroup[] = [
  {
    id: 'discover',
    label: { fr: 'Découvrir', en: 'Discover' },
    links: [
      {
        label: { fr: 'Présentation', en: 'Overview' },
        text: {
          fr: 'Ce que comprend une installation',
          en: 'What one installation includes',
        },
        href: productPath,
      },
      {
        label: { fr: 'Fonctionnement', en: 'How it works' },
        text: {
          fr: 'Installation, architecture et reprise',
          en: 'Installation, architecture and recovery',
        },
        href: page('how-it-works'),
      },
      {
        label: { fr: 'IA souveraine', en: 'Sovereign AI' },
        text: {
          fr: 'Modèles open source auto-hébergés sans coût au jeton',
          en: 'Self-hosted open-weight models with zero per-token fees',
        },
        href: page('sovereign-ai'),
      },
      {
        label: { fr: 'Comparatif', en: 'Comparison' },
        text: {
          fr: 'Face à un hyperscaler, un PaaS, un cloud open source ou le SaaS',
          en: 'Against a hyperscaler, PaaS, open-source cloud or SaaS',
        },
        href: page('comparison'),
      },
    ],
  },
  {
    id: 'trust',
    label: { fr: 'Confiance', en: 'Trust' },
    links: [
      {
        label: { fr: 'Sécurité et conformité', en: 'Security and compliance' },
        text: {
          fr: 'Les contrôles et leurs preuves',
          en: 'The controls and their evidence',
        },
        href: page('security'),
      },
      {
        label: { fr: 'Souveraineté', en: 'Sovereignty' },
        text: {
          fr: 'Où vont vos données, service par service',
          en: 'Where your data goes, service by service',
        },
        href: page('sovereignty'),
      },
      {
        label: { fr: 'Centre de confiance', en: 'Trust center' },
        text: {
          fr: 'Localisation, sous-traitants, contact sécurité',
          en: 'Data location, subprocessors, security contact',
        },
        href: page('trust'),
      },
      {
        label: { fr: 'Guides réglementaires', en: 'Regulation guides' },
        text: {
          fr: 'NIS2, DORA, CRA, Cloud Act…',
          en: 'NIS2, DORA, CRA, Cloud Act…',
        },
        href: resourcesPath,
      },
    ],
  },
];

// The tabs of the Swirl Cloud pages, in reading order.
export type CloudTab = 'product' | ProductPage;
export const cloudTabs: {
  id: CloudTab;
  label: Bilingual;
  href: (lang: Lang) => string;
}[] = [
  {
    id: 'product',
    label: { fr: 'Présentation', en: 'Overview' },
    href: productPath,
  },
  {
    id: 'how-it-works',
    label: { fr: 'Fonctionnement', en: 'How it works' },
    href: page('how-it-works'),
  },
  {
    id: 'sovereign-ai',
    label: { fr: 'IA souveraine', en: 'Sovereign AI' },
    href: page('sovereign-ai'),
  },
  {
    id: 'comparison',
    label: { fr: 'Comparatif', en: 'Comparison' },
    href: page('comparison'),
  },
  {
    id: 'security',
    label: { fr: 'Sécurité', en: 'Security' },
    href: page('security'),
  },
  {
    id: 'sovereignty',
    label: { fr: 'Souveraineté', en: 'Sovereignty' },
    href: page('sovereignty'),
  },
  {
    id: 'trust',
    label: { fr: 'Confiance', en: 'Trust' },
    href: page('trust'),
  },
];
