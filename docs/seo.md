# SEO

`src/layouts/Layout.astro` writes every page's title, description, canonical
URL, language alternates, social card and JSON-LD. Routes and site identity are
in `data/site.ts`; page text is in `data/` and the guides in
`src/content/articles/` (schema in `src/content.config.ts`).

## Pages

| Page                        | French                                | English                                  |
| --------------------------- | ------------------------------------- | ---------------------------------------- |
| Home                        | `/`                                   | `/en/`                                   |
| Services (3)                | `/developpement-applications-sur-mesure/`, `/logiciel-embarque-iot/`, `/cloud-prive-souverain-ia/` | `/en/custom-software-development/`, `/en/embedded-software-iot/`, `/en/sovereign-private-cloud-ai/` |
| Swirl Cloud                 | `/swirl-cloud/`                       | `/en/swirl-cloud/`                       |
| Swirl Cloud detail pages    | `/swirl-cloud/fonctionnement/`, `securite-conformite/`, `souverainete/`, `comparatif/` | `/en/swirl-cloud/how-it-works/`, `security-compliance/`, `sovereignty/`, `comparison/` |
| Resources and guides        | `/ressources/`, `/ressources/<slug>/` | `/en/resources/`, `/en/resources/<slug>/` |
| Case studies (10)           | `/projets/`, `/projets/<slug>/`       | `/en/projects/`, `/en/projects/<slug>/`  |
| Privacy                     | `/confidentialite/`                   | `/en/privacy/`                           |
| Swirl Cloud documentation   | none yet                              | `/en/swirl-cloud/docs/`, `/en/swirl-cloud/docs/<section>/<page>/` |

Service URLs sit at the root to carry the main search terms; the product keeps
its name in both languages. Inner pages use `src/layouts/Subpage.astro` for the
header, visible breadcrumbs and `BreadcrumbList`.

The documentation is the `help/` folder of the `swirl-cloud` repository,
fetched at build time ([deployment](deployment.md#swirl-cloud-documentation));
its routes come from `data/help.ts` and `data/routes.ts`, which add them to the
bilingual routes of `data/site.ts`. It is English only: its pages declare the
English URL as `x-default` and no French alternate, and the header's French
link leads to the French product page. Its diagrams are SVG files in
`help/diagrams/`, which `lib/help-links.mjs` inlines so they follow the theme.

Every Swirl Cloud page, the guides and the documentation are grouped in the
header's **Swirl Cloud** menu (`data/cloud-nav.ts`), by what a visitor wants to
do: discover, check trust, get started. The product pages and the documentation
share a row of tabs under the breadcrumbs, and each product page ends on the
next one (`components/CloudNav.astro`).

## Rules for every page

- A unique title starting with `Swirl | ` (at most 75 characters), a
  description of at most 175 characters, one H1, a self-canonical and a link to the other language.
- Links stay in the HTML, crawlable without JavaScript. Inner pages hydrate only
  the chat button; the Swirl Cloud menu and the phone menu are native popovers
  that work without it.
- Internal links between related pages: home service cards, service pages and
  case studies link to each other (keep `projects` in `data/expertise.ts`
  covering every case study), and service pages, Swirl Cloud pages and guides
  end with their related guides (`relatedArticles` in `data/site.ts`).
- When adding or renaming a page, update both languages and the routes in
  `data/site.ts`; the sitemap, `llms.txt` and social cards follow.

`/sitemap.xml` lists every page with its language alternates. Only guides and
documentation pages carry a `lastmod`: their `updated` date, which you change
whenever you re-check their facts. `/robots.txt` excludes the contact API. Unknown paths get the localized
404 page with a 404 status and `noindex`.

## Structured data

Every page has `Organization` (with `/logo.png` and its founder), `WebSite`, the
CEO `Person` and a `WebPage`. On top of that:

| Page                         | Adds                                              |
| ---------------------------- | ------------------------------------------------- |
| Service pages                | `Service` with an `OfferCatalog`, and `FAQPage`   |
| Swirl Cloud                  | `SoftwareApplication` (no `offers` until prices are published) and `FAQPage` |
| Security and sovereignty     | `FAQPage`                                         |
| Guides                       | `Article`, with its sources as citations          |
| Documentation pages          | `TechArticle`; the documentation home is a `CollectionPage` with an `ItemList` of every page |
| Resources and case-study hubs| `CollectionPage` with an `ItemList`               |
| Case studies                 | `CreativeWork`                                    |

FAQ answers must match the visible text. Google shows FAQ rich results only for
government and health sites, but other search and answer engines still read
them. JSON-LD escapes `<`, and inline scripts and styles must match the CSP
hashes.

## Social cards, icons and llms.txt

`src/pages/og/[image].png.ts` renders a 1200×630 card per page at build time
with the page's H1 (`lib/social-image.tsx`, Satori and sharp, with the bundled
Manrope font); the same module builds `/logo.png`, `/apple-touch-icon.png` and
`/favicon.ico` from `public/assets/mark.svg`. Satori sizes boxes the CSS way
(`content-box`), so a box with both a size and padding sets
`boxSizing: 'border-box'`. It pins `fflate` 0.7.3, which has a security advisory;
`overrides` in `package.json` swaps in 0.8.3, which renders identical cards.
Remove the override once satori depends on a fixed `fflate`.

`/llms.txt` summarizes the company, services, Swirl Cloud, Swirl Cloud
documentation, guides and case studies for AI answer engines, from the same
data.

## Checks

`npm run build`, then `python3 scripts/check-built-seo.py` and
`python3 scripts/check-built-security.py` check every page and both 404s:
metadata, social cards, links and anchors, language pairs, structured data, the
sitemap, `llms.txt`, icons and CSP hashes. The security script holds the
expected page count; raise it by two for each new page pair.

After a domain or route change, check the live site's redirects, canonicals and
language links, and update `siteConfig.origin` and the runtime `PUBLIC_ORIGIN`
together ([deployment](deployment.md), [DNS](dns.md)). After changing a social
card, preview a shared link in LinkedIn Post Inspector.

## References

- [Google: title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google: sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google: structured data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google: organization logo](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [The Open Graph protocol](https://ogp.me/)
- [llms.txt](https://llmstxt.org/)
