# Swirl website

Swirl's bilingual company website (French at `/`, English at `/en/`), live at
`https://swirlit.dev`. Pages are built with Astro 7 and React 19 and served by a
Node 26 application on Swirl's bare-metal Kubernetes cluster. Only the chat
button hydrates on every page; the homepage also hydrates its project gallery
and contact form, and the Sovereign AI page hydrates its token-vs-bare-metal
ROI calculator.

| Guide                                           | When to read it                                          |
| ----------------------------------------------- | -------------------------------------------------------- |
| [Deployment](docs/deployment.md)                | CI/CD, runtime, secrets, edge cache, email, Odoo, logs   |
| [DNS](docs/dns.md)                              | Public DNS records, direct or HA ingress                 |
| [Onboarding](docs/onboarding.md)                | Installing on a new cluster                              |
| [PostgreSQL and HA](docs/high-availability.md)  | Moving from one SQLite replica to PostgreSQL and two     |
| [SEO](docs/seo.md)                              | Adding or renaming pages, metadata and structured data   |
| [Client logos](docs/client-logos.md)            | Replacing a client logo                                  |

## Run it locally

Requires Node 26.13.1+ and npm.

```sh
npm ci
cp .env.example .env
npm run dev          # http://127.0.0.1:4321, stop with: npx astro dev stop
```

The development contact form uses the same storage, migrations and validation
as production and writes to `.data/contact.sqlite`. Leave the email and Odoo
settings empty to store inquiries without sending anything.

To run the production server instead:

```sh
npm run build
npm start            # http://127.0.0.1:8080, loads .env
```

Open it at exactly `PUBLIC_ORIGIN` from `.env`: the contact form rejects other
origins, `localhost` included.

## Checks

CI runs all of these except the PostgreSQL test; run them before pushing:

```sh
npm run check                          # Astro and TypeScript
npm run lint
npm run format:check
npm test                               # unit tests (CI also measures coverage)
npm run build
npm run test:e2e                       # Playwright and axe, on the build
node scripts/audit.mjs                 # npm audit, high and critical
python3 scripts/check-built-security.py
python3 scripts/check-built-seo.py
bash infra/scripts/test-delivery.sh
python3 infra/scripts/test-onboarding.py
bash infra/scripts/test-postgres.sh    # needs Docker
```

The end-to-end suite serves the build on port 4173 with a temporary database and
blocks requests to Odoo. Install its browser once with
`npx playwright install chromium`, or set `CHROMIUM_PATH` to an existing one.

## Where things are

| Area                         | Files                                                              |
| ---------------------------- | ------------------------------------------------------------------ |
| Text, routes and site data   | `data/` (French and US English side by side; routes in `site.ts`)  |
| Resource guides              | `src/content/articles/<lang>/<id>.md`                              |
| Pages and components         | `src/layouts/`, `components/` (Astro and React)                    |
| Styles                       | `styles/` (`globals.css` imports the site-wide files)              |
| Social cards and icons       | `lib/social-image.tsx`, `src/pages/og/`                            |
| Contact form, CRM and email  | `server/`, `runtime/`, `db/migrations/`                            |
| End-to-end tests             | `e2e/`, `playwright.config.ts`                                     |
| Deployment and releases      | `infra/`, `Dockerfile*`, `.gitlab-ci.yml`, `VERSION`               |

## Conventions

- **Colours.** The site follows the visitor's system theme (light without one);
  the header switches it. Every colour is a `light-dark(<light>, <dark>)` pair
  with at least 4.5:1 contrast; the axe scan checks every page template in both
  themes. The brand is plum (`--primary`, `--cta`), a deeper shade of Scaleway's
  purple, with one orange in both themes (`--highlight`, `#e8650f`) for keyboard
  focus rings and the brand's full stop;
  the platform's portal and sign-in pages use the same colours.
- **Styles.** `styles/globals.css` imports the site-wide files in cascade order: later
  files override earlier ones, so keep the order. In a layout, import its
  stylesheet before new components, or the stylesheet order on the page changes.
- **Claims.** Publish a fact about Swirl Cloud only once the platform
  demonstrates it; mark the rest as roadmap.

### Adding a guide

1. Write `src/content/articles/fr/<id>.md` and `en/<id>.md`, with sources and
   `updated` set to the day the facts were checked.
2. Register its slugs in `articleSlugs` and its related guides in
   `relatedArticles` (`data/site.ts`), and link it from the pages on its subject.
3. Raise the page count in `scripts/check-built-security.py` by two.

### Swirl Cloud documentation

Full technical, operator and API documentation is referenced in the
Cloud Console (`/console/docs/`, built in the
`swirl-cloud` repository); this website stays focused on product overview,
sovereignty, security & compliance, comparison and regulatory guides.

## Contact form and data

The form stores inquiries in the private `contact_messages` table and confirms
that the inquiry is **stored**, not emailed. It checks the origin, validates
every field (including a free-text subject), limits body size and submission
rate, and uses a honeypot, a timing check and idempotency keys. No endpoint
lists messages.

- **Storage:** SQLite on a persistent volume, one replica. PostgreSQL is opt-in
  and needs a data cutover first; see [PostgreSQL and HA](docs/high-availability.md).
  Migrations are numbered SQL files in `db/migrations`: never edit an applied
  one, add a new file.
- **CRM:** every inquiry is queued and sent to Odoo as a lead, retried until
  Odoo accepts it, never twice. The chat button opens Odoo Live Chat.
- **Email:** optional notifications through Resend (or Microsoft Graph).
- **Retention:** inquiries accepted by Odoo CRM (and their queue rows) are
  automatically deleted from the website database after 90 days; expired
  rate-limit records are purged hourly (`runtime/retention.ts`). Prospect leads
  in Odoo are retained up to 3 years after last contact (`src/layouts/Privacy.astro`).

Inspect a local database without changing it:

```sh
node --input-type=module -e "
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('.data/contact.sqlite', { readOnly: true });
console.table(db.prepare('SELECT id, name, email, service, created_at, notification_status FROM contact_messages ORDER BY created_at DESC').all());
db.close();"
```

## Privacy

No analytics, advertising trackers or cookies. The browser keeps only the theme
choice (`localStorage`) and, once the chat is opened, a marker for the current
tab (`sessionStorage`). Before adding any third-party script or embed, check the
[CNIL rules](https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi)
and update the notice in `src/layouts/Privacy.astro` (French and English).
