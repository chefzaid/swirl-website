import { getEntry } from 'astro:content';
import { absoluteUrl } from '../../data/site';
import { allRoutes, defaultAlternate, type Route } from '../../data/routes';
const escapeXml = (value: string) =>
  value.replace(
    /[<>&"']/g,
    (char) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
      })[char]!,
  );
// Articles and help pages record when their facts were last checked; other
// pages have no trustworthy modification date, so they carry none.
async function lastmod({ page, lang }: Route) {
  const updated =
    page.kind === 'article'
      ? (await getEntry('articles', `${lang}/${page.id}`))!.data.updated
      : page.kind === 'help'
        ? (await getEntry('help', page.id))!.data.updated
        : undefined;
  return updated
    ? `<lastmod>${updated.toISOString().slice(0, 10)}</lastmod>`
    : '';
}
export async function GET() {
  const dates = await Promise.all(allRoutes.map(lastmod));
  const urls = allRoutes
    .map(
      (route, index) =>
        `<url><loc>${escapeXml(absoluteUrl(route.path))}</loc>${dates[index]}${Object.entries(
          {
            ...route.alternates,
            'x-default': defaultAlternate(route),
          },
        )
          .map(
            ([lang, path]) =>
              `<xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(absoluteUrl(path))}"/>`,
          )
          .join('')}</url>`,
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
}
