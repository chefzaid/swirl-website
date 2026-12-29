# TODO

Open website work, added 2026-09-27. Worked through with the coding loop in
[`chefzaid/agents`](https://github.com/chefzaid/agents) (`CODING_AGENT.md`).

## Bugs to fix

- [ ] **Second reality pass discrepancies between website claims / AI ROI calculator and `swirl-cloud` live & source state** (found 2026-12-29 by checking every page, guide, and calculator assumption against `swirl-cloud` source and live `swirl-node-01`):
  - **RAG Workbench vs. Qdrant wiring** (`data/sovereign-ai.ts`, `data/comparison.ts`, `data/product.ts`, `src/content/articles/{fr,en}/sovereign-open-source-ai.md`): the website links Qdrant directly to the Cloud Console RAG Workbench ("Qdrant RAG"), whereas on `swirl-cloud` today `qdrant-0` runs as a standalone vector database service in `infra` while `scripts/lib/cloud_rag.py` stores chunks/embeddings in relational SQLite/PostgreSQL tables (`rag_documents`/`rag_chunks`, pgvector-compatible with deterministic trigram fallback). Either wire `cloud_rag.py` to Qdrant or separate the two claims on the website.
  - **AI ROI calculator calibration & hardware validation** (`lib/ai-roi.ts`, `components/SovereignAiCalculator.tsx`): server concurrency caps (12–35 active users per 48–96 GB VRAM GPU node; 25–70 per H100 node), blended token rates (including commercial prompt-caching discount sensitivity), and illustrative €900/mo server rental + Swirl margin are research-based estimates rather than live measured `swirl-cloud` GPU `vLLM` benchmarks or finalized editions pricing (`Needs Input › Editions and pricing`). Re-calibrate against real measured GPU `vLLM` / Kueue concurrency benchmarks and locked pricing once available.
  - **Ollama model pull download source missing from sovereignty inventory** (`data/sovereignty.ts`): `downloads` does not yet mention `registry.ollama.ai` when `aiAssistant.ollama.allowModelPull=true` is enabled (closed by default).
  - **Stale compliance framework & language counts** (`data/product.ts`, `data/how-it-works.ts`, `data/security.ts`, `data/compliance-controls.ts`, `data/compliance-frameworks.ts`): the website still publishes 5 compliance frameworks (`NIS2`, `ISO 27001`, `DORA`, `GDPR`, `CIS`) and "English and French" for the setup hub/SSO, whereas `swirl-cloud` now maps all 27 controls across 9 frameworks (adding `SOC 2`, `HDS`, `BSI C5:2020`, `BSI IT-Grundschutz`) and supports English, French, and German (`en|fr|de`).
  - **Per-environment database credentials & outdated roadmap item** (`data/product.ts`): `layers[3]` implies per-environment credentials cover MongoDB too (`applicationData.enabled` is off by default and covers PostgreSQL, Redis, and Kafka only, not MongoDB); `roadmap[2]` still lists self-service projects with quotas/roles/databases as roadmap even though `cloud-control-plane` is live on `swirl-node-01`.
  - **Measured cluster resource figures drifted after IaaS/AI additions** (`data/how-it-works.ts`): December 2026 measurements list ~8 cores / 42 GiB reserved and 45 GiB avg / 66 GiB peak, whereas live `swirl-node-01` after adding KubeVirt, Garage, Qdrant, Ollama, and Cloud Control Plane now requests ~12.4 cores / 58.3 GiB and uses ~64 GiB RAM. Refresh with a new 7-day Prometheus measurement once workloads stabilize.
  - **Upcoming regulatory guide freshness review** (`src/content/articles/{fr,en}/leaving-a-hyperscaler.md`, `nis2-checklist.md`): the EU Data Act switching-charge ban enters into force on 12 January 2027 (currently written in future tense) and France's NIS2 transposition status was last checked on 2026-10-23; re-verify and update `updated` dates in January 2027.

## Needs Input

Parts of tasks that cannot advance without the owner's decision or information. Answer under the item, and the next agent run applies the answer and removes the entry.

- [ ] **Company identity:** Details for the footer, contact section and legal notice: headquarters address, SIRET, legal form, share capital and RCS registry city, the OnOff business number (international format), and the publication director (Zaïd Chefchaouni as CEO?). *(task: Company details; asked by: Coding Agent)*
  - Answer:
- [ ] **Legal-notice host:** Host to name in the legal notice (French law asks for its name, address and phone): the provider and data-centre country of the bare-metal servers running `swirlit.dev`, and whether to also name Cloudflare as the CDN. *(task: Company details › legal notice; asked by: Coding Agent)*
  - Answer:
- [ ] **Contact data retention:** How long to keep contact inquiries and chat leads on the website side once they are in Odoo? Options: delete from the website database as soon as Odoo accepts the lead (Odoo stays the record); keep 3 years after the last contact, the CNIL's guideline for prospects; or another period. *(task: Quality and maintenance › contact data retention; asked by: Coding Agent)*
  - Answer:
- [ ] **Privacy legal basis:** Legal basis to state on the privacy page for answering inquiries and chats: pre-contractual steps at the visitor's request (GDPR art. 6(1)(b)), legitimate interest (art. 6(1)(f)), or consent (the form's checkbox, which then must be withdrawable)? *(task: Company details › GDPR Article 13 privacy notice; asked by: Coding Agent)*
  - Answer:
- [ ] **Product domain:** Which domain serves the Swirl Cloud product pages: keep them under `swirlit.dev`, or move them to one of `swirl.cloud`, `swirlcloud.io`, `swirl-cloud.com` once acquired? *(task: Domains; asked by: Coding Agent)*
  - Answer:
- [ ] **Editions and pricing:** Licensing decision for the editions and pricing page and the cost calculator: edition names, what each includes, prices or "on quote", support hours and SLA targets. *(task: Swirl Cloud product pages › editions and pricing, cost calculator; asked by: Coding Agent)*
  - Answer:
- [ ] **Platform marketing material:** Material from the platform for the product pages: a sample evidence pack exported from a reference installation (no production data), screenshots or short videos of the setup hub, portal, deployment and compliance views for the guided tour, and the release-notes source or URL for the releases page (product docs are referenced in the Cloud Console at `/console/docs/`). *(task: Swirl Cloud product pages › sample evidence pack, guided tour, releases page; asked by: Coding Agent)*
  - Answer:
- [ ] **Trust center and legal texts:** Texts and links for the trust center and the offer's legal pages: the data processing agreement template, terms of service, SLA and acceptable use texts (reviewed by counsel?), and the status page URL. Build the trust center now from what is already published (data location, subprocessors, certification status, security contact) or wait for these? *(task: Swirl Cloud product pages › trust center, legal pages for the offer; asked by: Coding Agent)*
  - Answer:
- [ ] **Search engine access:** Verify `swirlit.dev` in Google Search Console and Bing Webmaster Tools by DNS (`docs/dns.md`), or give the HTML verification tokens to add as meta tags; the Rich Results Test and LinkedIn Post Inspector are manual checks on your accounts. For keyword research, which data source (Semrush, Ahrefs, Google Keyword Planner) can the agent use? *(task: SEO follow-up; asked by: Coding Agent)*
  - Answer:
- [ ] **Case-study outcomes:** Measured outcomes for each case study (figures, constraints, team size, duration, technology) that clients allow to be published. *(task: SEO follow-up › expand case studies; asked by: Coding Agent)*
  - Answer:

## Quality and maintenance (added 2026-10-23)

- [x] End-to-end tests (Playwright) for the contact and demo forms, language and theme switches, chat and phone menu; CI gates the image on them. *(2026-10-23)*
- [x] Accessibility scan (axe, WCAG 2.2 AA) of every page template in both themes, at desktop and phone width; contrast and link-name issues fixed. *(2026-10-23)*
- [x] Dependencies updated: Node types 24, React 19.3, Tailwind 4.3, oxlint 1.89, Astro React integration 7.1, TypeScript 6.0, satori 0.63 (with an `fflate` override; `npm audit` is clean). *(2026-10-23)*
- [ ] TypeScript 7. **Blocked:** `@astrojs/check` needs TypeScript's JavaScript API, which 7.0 no longer ships.
- [x] Clear the `picomatch` `GHSA-fc5q-39xc-vjpf` exception in `scripts/audit.mjs` (expires `2026-12-31`) once a fixed release is available or re-assess before expiry. *(2026-12-11: advisory cleared, exception removed)*
- [x] Cleanup: styles split by area in `styles/`, shared layout blocks and helpers, dead exports and compatibility code removed, code formatting checked in CI, docs simplified. *(2026-10-31)*
- [ ] Contact data retention: delete stored inquiries, their CRM queue rows and expired rate-limit records after a fixed period once the lead is in Odoo, and state the period on the privacy page (FR and EN). *(waiting: see Needs Input › Contact data retention)*

## Content and discovery (added 2026-10-23)

The guides are what a NIS2 or DORA buyer finds first, and the product pages are
what convinces them; link the two and keep adding guides on the questions
Swirl Cloud answers, with sources and dates as for the existing ones.

- [x] Related guides at the end of service pages, Swirl Cloud pages and guides (`relatedArticles` in `data/site.ts`). *(2026-10-23)*
- [x] Guides: sitemap `lastmod`, contents list, print styles, newest first on the hub, linked from the homepage and the 404 page. *(2026-10-23)*
- [x] Guide (FR and EN): the Cyber Resilience Act for makers of software and connected products. *(2026-10-23)*
- [x] Guide (FR and EN): the CLOUD Act and data hosted in Europe. *(2026-10-23)*
- [x] Guide (FR and EN): **Sovereign Open-Source AI without Per-Token API Bills** — why companies running AI coding assistants, internal RAG search, and autonomous agents face runaway token bills, rate limits, and US CLOUD Act / GDPR / EU AI Act exposure on commercial LLM APIs, and how self-hosting open-weight models (Mistral, Qwen, Llama, DeepSeek via Ollama + Qdrant RAG) on EU bare metal unlocks unlimited usage at predictable fixed cost with full data sovereignty. *(2026-12-29)*
- [x] NIS2 guide re-checked: France has still not voted its transposition law. *(2026-10-23)*

## Company details

- [ ] Show the headquarters address in the footer and contact page (FR and EN). *(waiting: see Needs Input › Company identity)*
- [ ] Show the SIRET number. *(waiting: see Needs Input › Company identity)*
- [ ] Show the business phone number (OnOff virtual number) with a `tel:` link. *(waiting: see Needs Input › Company identity)*
- [ ] Complete the privacy notice to GDPR Article 13 (FR and EN): controller identity (from the details above), legal basis, retention period and the right to lodge a complaint with the CNIL (published 2026-10-23). *(waiting: see Needs Input › Company identity, Privacy legal basis, Contact data retention)*
- [ ] Add a legal notice page (mentions légales) with company name, SIRET, headquarters address, phone, publication director and host, linked from the footer; no such page exists today. *(waiting: see Needs Input › Company identity, Legal-notice host)*

## Odoo integration through its API

- [x] Create an Odoo CRM lead for every accepted contact-form submission through the platform's intake API, with the integration key from Vault `secret/apps/swirl-website/odoo` and the in-cluster Odoo address. *(2026-10-07)*
- [x] Keep the stored inquiry as the source of truth: `contact_crm_queue` retries with backoff until Odoo accepts, records the lead ID, and queues inquiries stored before the integration. *(2026-10-07)*
- [x] Tests for lead creation, Odoo unavailability, rejected keys, concurrent claims and the backfill migration. *(2026-10-07)*

## Support / Chat with us widget

- [x] "Chat with us" button on the home pages opening Odoo Live Chat in a frame served by `odoo.swirlit.dev`; project pages stay free of client JavaScript. *(2026-10-07)*
- [x] Content Security Policy: only `frame-src https://odoo.swirlit.dev` is added; the widget runs under Odoo's origin. *(2026-10-07)*
- [x] Nothing loads or is stored until the visitor selects the button. *(2026-10-07)*
- [x] Privacy page (FR and EN): Odoo CRM leads, chat transcripts and the chat's cookies and storage. *(2026-10-07)*
- [x] Chloé, the chat persona (`infra/odoo/chat-persona.json`, avatar and FR/EN texts), and answering chats by email, explained on the privacy page. *(2026-10-07)*
- [x] Chat on every page; Chloé shown online (green dot) on the button and in the chat; a chat window opens at once on click while Odoo's chat starts; her closing message promises a quick answer without naming email. *(2026-10-09)*
- [x] The chat in the site's plum end to end: Odoo's button and header from `colors` in `chat-persona.json` (a test keeps them equal to `--chat-header`), Odoo's window themed by the platform add-on, the loading window matching it, and Chloé's avatar and the social cards' glow off the old Scaleway purple. *(2026-11-09)*

## Swirl Cloud product pages (added 2026-10-04)

Present Swirl Cloud as a product, not only as the "Cloud & AI" service card: a
sovereign company cloud on bare metal for European SMEs and regulated mid-market
companies, which they own like on-premises, run like SaaS and can leave at any
time. Publish a claim only once the platform demonstrates it (measured install
time, sovereignty mode, compliance evidence); mark the rest as roadmap.

- [x] Product landing page (FR and EN) at `/swirl-cloud/` and `/en/swirl-cloud/`: value proposition, target customers (20–500 employees, NIS2, DORA ICT suppliers, customer security questionnaires), what one installation includes by layer, how it is delivered (installed on the customer's servers, run by their team, or operated by Swirl on servers hosted in the EU), roadmap, FAQ and a demo call to action, linked from every header and the "Cloud & AI" card. *(2026-10-09)*
- [x] "How it works" page (`/swirl-cloud/fonctionnement/`, `/en/swirl-cloud/how-it-works/`): install on rented or owned servers, architecture diagram, environments and delivery flow, high availability and recovery, with measured figures only (October 2026; recovery time is left out until measured). *(2026-10-09)*
- [x] Sovereignty page (`/swirl-cloud/souverainete/`, `/en/swirl-cloud/sovereignty/`): hosting and jurisdiction chosen by the customer, every external service with its provider and what it receives, telemetry switched off, standard formats for leaving, and the strict sovereignty mode and exit runbook as roadmap. *(2026-10-09)*
- [x] Security and compliance page (`/swirl-cloud/securite-conformite/`, `/en/swirl-cloud/security-compliance/`): the 27 catalog controls by theme with their NIS2, ISO/IEC 27001, DORA, GDPR and CIS mappings, how the evidence is produced, the audit reports, the vulnerability disclosure policy (contact@swirlit.dev) and penetration-test status. *(2026-10-09)*
- [ ] Publish a sample evidence pack generated on a reference installation (no production data) on the security page. *(waiting: see Needs Input › Platform marketing material)*
- [ ] Editions and pricing page matching the licensing decision (self-hosted community, managed, enterprise/LTS): what each includes, support hours and the SLA. *(waiting: see Needs Input › Editions and pricing)*
- [ ] Cost calculator (React island): server count and size, users and applications in; fixed monthly cost and an equivalent hyperscaler estimate out, with every assumption and price source shown and dated. *(waiting: see Needs Input › Editions and pricing)*
- [x] Comparison page (`/swirl-cloud/comparatif/`, `/en/swirl-cloud/comparison/`) against a hyperscaler, a do-it-yourself Kubernetes distribution and a stack of separate SaaS subscriptions on seven factual criteria, with when to choose each. *(2026-10-09)*
- [x] **Sovereign, Token-Free Open-Source AI & Self-Hosted LLMs showcase (FR and EN — dedicated page `/swirl-cloud/ia-souveraine/` & `/en/swirl-cloud/sovereign-ai/` plus highlights on the product, sovereignty, and comparison pages; owner's request, 2026-12-27):** added bilingual Sovereign AI page, product/sovereignty/comparison highlights, honest built vs. roadmap split, and the interactive "Token API Burn vs. Unlimited Sovereign AI" ROI calculator (`components/SovereignAiCalculator.tsx`, `lib/ai-roi.ts`, unit & Playwright E2E/axe tests). *(2026-12-29)*
- [x] Extend the comparison page (FR and EN) with the two kinds of provider it leaves out, from the comparison of 2026-12-07 in the swirl-cloud TODO (its Part VI): a platform as a service (`git push` deployment and managed add-ons) and an open-source cloud on rented servers (VMs, managed databases and clusters billed by use), plus a **Sovereign Self-Hosted Open-Source AI (Zero Per-Token API Fees)** comparison row contrasting pay-per-token US LLM APIs against unlimited self-hosted Ollama/open-weight models on EU bare metal. *(2026-12-29)*
- [ ] Case study of the company's own installation: what runs on it, deployment frequency, recovery drills and availability, from real measurements. **Blocked:** needs a measured restore drill (tracked in `swirl-cloud` §8; availability has been recorded since 2026-10-05).
- [x] Demo request path: a "Swirl Cloud demo" choice in the contact form (preselected from the product page's demo links), naming the company instead of a subject, stored like other inquiries and sent to the CRM as a lead named after the company with the company as partner. *(2026-10-09; simplified 2026-11-26 in `823a912`: topic choice removed, contact form goes straight to subject)*
- [ ] Guided product tour (screenshots or short videos of the setup hub, portal, deployment and compliance views) without requiring a live account. *(waiting: see Needs Input › Platform marketing material)*
- [ ] Trust center page: data location, subprocessors, data processing agreement template, certification status, status page link and security contact. *(waiting: see Needs Input › Trust center and legal texts)*
- [x] Serve `/.well-known/security.txt` with the security contact (contact@swirlit.dev), policy links to the disclosure section and a 180-day expiry renewed by each build, and keep it in the built-security check. *(2026-10-09)*
- [ ] Legal pages for the offer: terms of service, SLA, data processing agreement and acceptable use (FR and EN), linked from the footer. *(waiting: see Needs Input › Trust center and legal texts)*
- [x] Swirl Cloud documentation at `/en/swirl-cloud/docs/`: the help center written in `help/` of the swirl-cloud repository (its ADR 0039), fetched at build time by `scripts/fetch-help.mjs` and rendered with a section sidebar, its own SEO rules (English only, `TechArticle`, dated sitemap entries) and links from both product overviews. *(live 2026-12-06: the home and 25 pages answer, both product overviews link them, sitemap and `llms.txt` list them)*
- [x] **Migrate Swirl Cloud documentation off the website into the Swirl Cloud Web Console (owner's request, 2026-12-11):** retired `scripts/fetch-help.mjs`, `.help/`, `/en/swirl-cloud/docs/`, `data/help.ts`, `data/routes.ts`, `lib/help.ts`, `lib/help-links.mjs`, `styles/docs.css`, `src/layouts/Docs*.astro`, sitemap and `llms.txt` doc entries, and updated `data/cloud-nav.ts`, `components/CloudNav.astro`, `components/SiteHeader.tsx`, `components/Portfolio.tsx`, `src/layouts/HowItWorks.astro` and docs now that `swirl-cloud` references the Help Center inside the Cloud Console (`/console/docs/`). *(2026-12-29)*
- [x] Swirl Cloud documentation follow-ups (superseded by moving product documentation into the Web Console `/console/docs/` above). *(2026-12-29)*
- [x] Swirl Cloud navigation (owner's request, 2026-12-06): a **Swirl Cloud** header menu grouping the product pages, the regulation guides and the documentation by intent (discover, trust, get started; `data/cloud-nav.ts`), shared tabs on the product pages and the documentation with a next-page card at the end (`components/CloudNav.astro`), the help center's diagrams inlined in the site's theme, the homepage teaser and the Cloud & AI service page pointing at the product, and the product pages' facts brought up to date (December 2026 measurements, backups, high availability, exit plan, external services). *(live 2026-12-06, release after `ca85212`: menu on every page, tabs on the product and documentation pages, five diagrams on the architecture page and one on each related guide)*
- [ ] Releases page listing platform versions, release channels and changelog highlights, linked to `/en/swirl-cloud/docs/`. *(waiting: see Needs Input › Platform marketing material)*
- Resource articles (FR and EN) under `/ressources/` and `/en/resources/`, each with its sources, last-checked date and the demo call to action:
  - [x] NIS2 readiness checklist, with the French transposition status as of 2026-10-09. *(2026-10-09)*
  - [x] DORA obligations for ICT suppliers: register, contract clauses, incident support, subcontracting, audits, exit and critical providers. *(2026-10-09)*
  - [x] Leaving a hyperscaler: Data Act switching rights, inventory, portable equivalents, sizing, data move, cutover and records. *(2026-10-09)*
  - [x] French electronic invoicing: the 2026–2027 calendar, approved platforms, formats, the four new mentions, e-reporting and sanctions. *(2026-10-09)*
- [x] Structured data (`SoftwareApplication` and `FAQPage` on the product page, `FAQPage` on the security and sovereignty pages, `Article` on guides, `CollectionPage` hubs), sitemap entries, hreflang pairs and Open Graph images for every new page, all covered by `check-built-seo.py`. *(2026-10-09)*
- [ ] Customer links in the header once they exist: status page, support and fleet console sign-in.

## Domains

- [x] `swirlit.dev`
- [ ] `swirl.cloud`
- [ ] `swirlcloud.io`
- [ ] `swirl-cloud.com`
- [ ] Choose which domain serves the product pages (a section of `swirlit.dev` or a product domain above), then set canonical URLs and redirects so both never compete in search. *(waiting: see Needs Input › Product domain)*

## SEO follow-up (added 2026-10-07)

Review after the service pages, case-study hub, social cards and HTML
compression: technical SEO A−, on-page B, content C, authority D,
measurement D (C+ overall). The site is technically sound but thin and
unmeasured; competitive terms need the items below, plus the legal notice
(Company details) and the resource articles (Swirl Cloud product pages).

- [ ] Verify `swirlit.dev` in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml` and record a baseline (indexed pages, queries, impressions). *(waiting: see Needs Input › Search engine access)*
- [x] Confirm documents reach visitors with `Content-Encoding` through Cloudflare (2026-10-08: Brotli for Brotli clients, also from the edge cache, and plain HTML for the others)
- [ ] Run Google's Rich Results Test on a service, hub and case-study page, and check a shared link in LinkedIn Post Inspector. *(waiting: see Needs Input › Search engine access)*
- [ ] Keyword research with real volume and difficulty data (FR and EN); adjust service titles, H1s and slugs only where the data supports it. *(waiting: see Needs Input › Search engine access)*
- [ ] Expand each case study to 600–1,000 words with measured outcomes, constraints and technology, and a subtitle or H2 carrying its search terms; verifiable facts only. *(waiting: see Needs Input › Case-study outcomes)*
- [ ] Add the company LinkedIn page and directory profiles (Clutch, Malt, Sortlist) to the `Organization` `sameAs` once they exist.
- [ ] Create a Google Business Profile once the headquarters address is published. *(waiting: see Needs Input › Company identity)*
- [x] Trim the chat launcher bundle on the home pages: the Odoo origin, chat channel and contact link now come as props, so the island no longer bundles the site data (22 KB to 2.3 KB, 7.7 KB to 1.3 KB gzipped). *(2026-10-09)*
