import type { Bilingual, Lang } from './portfolio.ts';
import {
  helpPagePath,
  helpPath,
  productPagePath,
  productPath,
  resourcesPath,
  type ProductPage,
} from './site.ts';

// Everything about Swirl Cloud, grouped by what a visitor wants to do: discover
// the product, check that it can be trusted, then install and run it. The
// header's "Swirl Cloud" menu shows the groups; the Swirl Cloud pages share the
// tabs below and end on the next one.
export interface CloudLink {
  label: Bilingual;
  text: Bilingual;
  href: (lang: Lang) => string;
  // The help center is in English only.
  english?: boolean;
}
export interface CloudGroup {
  id: string;
  label: Bilingual;
  links: CloudLink[];
}

const page = (id: ProductPage) => (lang: Lang) => productPagePath(id, lang);
const docs = (id: string) => () => helpPagePath(id);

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
        label: { fr: 'Comparatif', en: 'Comparison' },
        text: {
          fr: 'Face à un hyperscaler, au fait maison ou au SaaS',
          en: 'Against a hyperscaler, do-it-yourself or SaaS',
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
        label: { fr: 'Guides réglementaires', en: 'Regulation guides' },
        text: {
          fr: 'NIS2, DORA, CRA, Cloud Act…',
          en: 'NIS2, DORA, CRA, Cloud Act…',
        },
        href: resourcesPath,
      },
    ],
  },
  {
    id: 'docs',
    label: { fr: 'Documentation (en anglais)', en: 'Documentation' },
    links: [
      {
        label: { fr: 'Premiers pas', en: 'Getting started' },
        text: {
          fr: 'Ce qu’est Swirl Cloud et ce qu’il faut',
          en: 'What Swirl Cloud is and what you need',
        },
        href: docs('getting-started/overview'),
        english: true,
      },
      {
        label: { fr: 'Architecture', en: 'Architecture' },
        text: {
          fr: 'La plateforme en cinq schémas',
          en: 'The platform in five diagrams',
        },
        href: docs('getting-started/architecture'),
        english: true,
      },
      {
        label: { fr: 'Toute la documentation', en: 'All documentation' },
        text: {
          fr: 'Installer, migrer, utiliser, exploiter',
          en: 'Install, migrate, use and operate',
        },
        href: () => helpPath,
        english: true,
      },
    ],
  },
];

// The tabs of the Swirl Cloud pages, in reading order.
export type CloudTab = 'product' | ProductPage | 'docs';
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
    id: 'docs',
    label: { fr: 'Documentation', en: 'Docs' },
    href: () => helpPath,
  },
];
