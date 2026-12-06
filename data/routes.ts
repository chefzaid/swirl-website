import type { Lang } from './portfolio.ts';
import { documentRoutes, type PageRef } from './site.ts';
import { helpPageIds, helpPagePath, helpPath } from './help.ts';

// Every document the site serves: the bilingual pages of data/site.ts and the
// English-only help center. Build-time module (it lists files), unlike
// data/site.ts, which the homepage also hydrates.
export type HelpPageRef = { kind: 'help-index' } | { kind: 'help'; id: string };
export interface Route {
  path: string;
  lang: Lang;
  // The help center has no French version yet, so `fr` may be missing.
  alternates: { fr?: string; en: string };
  page: PageRef | HelpPageRef;
}

const helpRoutes: Route[] = [
  {
    path: helpPath,
    lang: 'en',
    alternates: { en: helpPath },
    page: { kind: 'help-index' },
  },
  ...helpPageIds.map((id): Route => ({
    path: helpPagePath(id),
    lang: 'en',
    alternates: { en: helpPagePath(id) },
    page: { kind: 'help', id },
  })),
];

export const allRoutes: Route[] = [...documentRoutes, ...helpRoutes];

// hreflang x-default: French where it exists, else the only version.
export const defaultAlternate = (route: Route) =>
  route.alternates.fr ?? route.alternates.en;
