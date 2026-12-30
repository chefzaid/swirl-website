import type { Bilingual } from './portfolio.ts';

// Comparison of ways to run a company's IT. Describe each option by kind, with
// no vendor named and no figure that is not Swirl Cloud's own; Swirl Cloud
// cells state only what the platform's docs/features.md records as built today,
// what is on the roadmap, and what it does not do.
export const options = [
  'swirl',
  'hyperscaler',
  'paas',
  'oscloud',
  'kubernetes',
  'saas',
] as const;
type Option = (typeof options)[number];

export const optionNames: Record<Option, Bilingual> = {
  swirl: { fr: 'Swirl Cloud', en: 'Swirl Cloud' },
  hyperscaler: { fr: 'Hyperscaler', en: 'Hyperscaler' },
  paas: { fr: 'PaaS managé', en: 'Managed PaaS' },
  oscloud: {
    fr: 'Cloud open source sur serveurs loués',
    en: 'Open-source cloud on rented servers',
  },
  kubernetes: {
    fr: 'Distribution Kubernetes à assembler',
    en: 'Do-it-yourself Kubernetes distribution',
  },
  saas: { fr: 'Abonnements SaaS séparés', en: 'Separate SaaS subscriptions' },
};

export const comparison = {
  title: {
    fr: 'Swirl Cloud comparé : hyperscaler, PaaS, Kubernetes, SaaS',
    en: 'Swirl Cloud Compared: Hyperscaler, PaaS, Kubernetes, SaaS',
  },
  description: {
    fr: 'Swirl Cloud face à un hyperscaler, un PaaS, un cloud open source loué, Kubernetes à assembler et le SaaS : coûts, IA souveraine, conformité et sortie.',
    en: 'Swirl Cloud against a hyperscaler, a PaaS, an open-source rented cloud, DIY Kubernetes and SaaS: billing, sovereign AI, compliance and exit.',
  },
  heading: {
    fr: 'Six façons de faire tourner votre informatique.',
    en: 'Six ways to run your company’s IT.',
  },
  accent: { fr: 'Comparées sur des faits.', en: 'Compared on facts.' },
  lead: {
    fr: 'Hyperscaler, PaaS managé, cloud open source sur serveurs loués, distribution Kubernetes à assembler, abonnements SaaS ou Swirl Cloud. Chaque cellule distingue ce qui fonctionne aujourd’hui, ce qui est prévu et ce que chaque approche ne fait pas.',
    en: 'Hyperscaler, managed PaaS, open-source cloud on rented servers, DIY Kubernetes, SaaS subscriptions, or Swirl Cloud. Each cell separates what works today, what is planned, and what each option does not do.',
  },
  tags: [
    'Bare metal',
    'Hyperscaler',
    'PaaS',
    'Open-source cloud',
    'Kubernetes',
    'SaaS',
  ],
  criteria: [
    {
      name: { fr: 'Où cela fonctionne', en: 'Where it runs' },
      values: {
        swirl: {
          fr: 'Sur vos serveurs dédiés, loués chez l’hébergeur de votre choix ou dans vos locaux',
          en: 'On your dedicated servers, rented from the host you choose or on your premises',
        },
        hyperscaler: {
          fr: 'Dans les centres de données du fournisseur, aux régions qu’il propose',
          en: 'In the provider’s data centers, in the regions it offers',
        },
        paas: {
          fr: 'Dans les régions exploitées par l’éditeur PaaS (parfois en mode dédié ou sur site)',
          en: 'In the PaaS provider’s regions (sometimes with a dedicated or on-premises option)',
        },
        oscloud: {
          fr: 'Sur des serveurs loués gérés par le fournisseur ou auto-hébergés sur votre matériel',
          en: 'On provider-managed rented servers or self-hosted on your own hardware',
        },
        kubernetes: { fr: 'Sur vos serveurs', en: 'On your servers' },
        saas: {
          fr: 'Sur l’infrastructure de chaque éditeur',
          en: 'On each vendor’s infrastructure',
        },
      },
    },
    {
      name: { fr: 'Facturation', en: 'Billing' },
      values: {
        swirl: {
          fr: 'Le prix mensuel fixe de vos serveurs, sans facturation à l’usage (offres de support à définir)',
          en: 'The fixed monthly price of your servers, with no usage billing (support tiers to be published)',
        },
        hyperscaler: {
          fr: 'À l’usage : calcul, stockage, trafic sortant et services gérés',
          en: 'By usage: compute, storage, egress traffic and managed services',
        },
        paas: {
          fr: 'À la seconde ou au forfait par application et par add-on géré',
          en: 'Per second or per plan for each application and managed add-on',
        },
        oscloud: {
          fr: 'À l’usage par VM, base gérée ou cluster (ou prix de vos serveurs en auto-hébergement)',
          en: 'By usage per VM, managed database or cluster (or server cost when self-hosted)',
        },
        kubernetes: {
          fr: 'Le prix des serveurs, plus le temps de votre équipe plateforme',
          en: 'The servers’ price, plus your platform team’s time',
        },
        saas: {
          fr: 'Par utilisateur ou par formule, chez chaque éditeur',
          en: 'Per user or per plan, with each vendor',
        },
      },
    },
    {
      name: { fr: 'Ce qui est inclus', en: 'What is included' },
      values: {
        swirl: {
          fr: 'Livraison GitOps, SSO, bases de données, VM/Kubernetes IaaS, supervision, sécurité, ERP, helpdesk, IA locale et preuves d’audit',
          en: 'GitOps delivery, SSO, databases, VM/Kubernetes IaaS, monitoring, security, ERP, help desk, local AI and audit evidence',
        },
        hyperscaler: {
          fr: 'Des briques d’infrastructure et de services gérés à choisir, configurer et relier',
          en: 'Infrastructure and managed-service building blocks to select, configure and connect',
        },
        paas: {
          fr: 'Déploiement git push, runtimes managés, autoscaling et add-ons (bases, S3) ; sans ERP ni usine logicielle complète',
          en: 'Git push deployment, managed runtimes, autoscaling and add-ons (databases, S3); no ERP or full software factory',
        },
        oscloud: {
          fr: 'VMs, bases gérées, clusters Kubernetes, réseau privé et parfois runners CI ; sans SSO métier, ERP ni preuves d’audit',
          en: 'VMs, managed databases, Kubernetes clusters, private networking and sometimes CI runners; no company SSO, ERP or audit evidence',
        },
        kubernetes: {
          fr: 'Un cluster ; livraison, identité, supervision, sécurité et sauvegardes sont à ajouter',
          en: 'A cluster; delivery, identity, monitoring, security and backups are yours to add',
        },
        saas: {
          fr: 'Une fonction métier ou technique par abonnement',
          en: 'One business or technical function per subscription',
        },
      },
    },
    {
      name: { fr: 'Qui l’exploite', en: 'Who operates it' },
      values: {
        swirl: {
          fr: 'Vos équipes, avec le hub d’installation, la Console Web et une procédure par alerte (exploitation par Swirl sur la feuille de route)',
          en: 'Your team, with the setup hub, Web Console and a runbook per alert (operation by Swirl on the roadmap)',
        },
        hyperscaler: {
          fr: 'Le fournisseur pour l’infrastructure, vous pour votre configuration',
          en: 'The provider for the infrastructure, you for your configuration',
        },
        paas: {
          fr: 'L’éditeur PaaS exploite la plateforme et les add-ons ; vous déployez votre code',
          en: 'The PaaS vendor operates the platform and add-ons; you deploy your code',
        },
        oscloud: {
          fr: 'Le fournisseur sur son cloud hébergé, ou votre équipe si vous l’auto-hébergez',
          en: 'The provider on its hosted cloud, or your team if you self-host it',
        },
        kubernetes: {
          fr: 'Votre équipe plateforme',
          en: 'Your platform team',
        },
        saas: { fr: 'Chaque éditeur', en: 'Each vendor' },
      },
    },
    {
      name: { fr: 'IA souveraine et LLM', en: 'Sovereign AI & LLMs' },
      values: {
        swirl: {
          fr: 'Modèles open source auto-hébergés sur vos serveurs (Ollama, passerelle OpenAI, espace RAG Console et base vectorielle Qdrant) à coût fixe, sans facturation au jeton ni sortie vers des API américaines (chat SSO clé en main, point IDE et GPU vLLM sur la feuille de route)',
          en: 'Self-hosted open-weight models on your servers (Ollama, OpenAI-compatible gateway, Console RAG workbench and standalone Qdrant vector DB) at fixed server cost, with zero per-token API fees and zero US egress (turnkey SSO chat, IDE endpoint and GPU vLLM on the roadmap)',
        },
        hyperscaler: {
          fr: 'API LLM facturées au jeton ou instances GPU à l’heure ; requêtes traitées chez le fournisseur, souvent sous juridiction américaine',
          en: 'Pay-per-token LLM APIs or hourly GPU instances; prompts are processed on the provider’s infrastructure, often under US jurisdiction',
        },
        paas: {
          fr: 'S’appuie le plus souvent sur des API LLM tierces facturées au jeton ou des add-ons séparés',
          en: 'Typically relies on third-party pay-per-token LLM APIs or separate add-ons',
        },
        oscloud: {
          fr: 'Inférence ou VM GPU facturées à l’usage ; sans espace RAG d’entreprise ni contrôles EU AI Act prêts à l’emploi',
          en: 'Usage-billed inference or GPU VMs; no built-in company RAG workbench or EU AI Act control pack',
        },
        kubernetes: {
          fr: 'Auto-hébergement possible, mais l’exécution, le RAG, la sécurité et les quotas sont entièrement à assembler',
          en: 'Self-hosting is possible, but runtime, RAG, access control and quotas are entirely yours to assemble',
        },
        saas: {
          fr: 'Abonnements IA par siège ou API au jeton, majoritairement américains, avec quotas et conditions tierces',
          en: 'Per-seat AI subscriptions or per-token APIs, mostly US-hosted, with rate limits and third-party terms',
        },
      },
    },
    {
      name: { fr: 'Preuves de conformité', en: 'Compliance evidence' },
      values: {
        swirl: {
          fr: 'Contrôles rattachés à NIS2, ISO/IEC 27001, DORA, RGPD et CIS évalués en continu, plus dossier de preuves signé',
          en: 'Controls mapped to NIS2, ISO/IEC 27001, DORA, GDPR and CIS evaluated continuously, plus a signed evidence pack',
        },
        hyperscaler: {
          fr: 'Les certifications du fournisseur pour son périmètre ; celles de votre configuration sont à réunir',
          en: 'The provider’s certifications for its scope; evidence for your configuration is yours to gather',
        },
        paas: {
          fr: 'Certifications du fournisseur PaaS (parfois HDS ou SecNumCloud) ; vos contrôles applicatifs restent à documenter',
          en: 'PaaS vendor certifications (sometimes HDS or SecNumCloud); your own application controls remain yours to document',
        },
        oscloud: {
          fr: 'Peu ou pas de preuves de conformité intégrées ; rapports d’audit et contrôles à construire',
          en: 'Little or no built-in compliance evidence; audit packs and controls are yours to build',
        },
        kubernetes: { fr: 'À construire', en: 'Yours to build' },
        saas: {
          fr: 'Les rapports de chaque éditeur, à réunir un par un',
          en: 'Each vendor’s reports, gathered one by one',
        },
      },
    },
    {
      name: { fr: 'Juridiction', en: 'Jurisdiction' },
      values: {
        swirl: {
          fr: 'Celle de l’hébergeur et du pays que vous choisissez ; trafic public via Cloudflare (États-Unis) par défaut, ou sans Cloudflare avec TLS ACME / installation privée',
          en: 'That of the host and country you choose; public traffic passes through Cloudflare (US) by default, or without Cloudflare via ACME TLS / private install',
        },
        hyperscaler: {
          fr: 'Celle du fournisseur ; un fournisseur américain reste soumis au droit américain, comme le CLOUD Act',
          en: 'The provider’s; a US provider remains subject to US law, such as the CLOUD Act',
        },
        paas: {
          fr: 'Celle de l’éditeur PaaS et des hébergeurs qu’il utilise',
          en: 'That of the PaaS vendor and the underlying hosts it uses',
        },
        oscloud: {
          fr: 'Celle du fournisseur sur son cloud hébergé, ou de votre hébergeur en auto-hébergement',
          en: 'The provider’s on its hosted cloud, or your chosen host when self-hosted',
        },
        kubernetes: {
          fr: 'Celle de l’hébergeur que vous choisissez',
          en: 'That of the host you choose',
        },
        saas: { fr: 'Celle de chaque éditeur', en: 'Each vendor’s' },
      },
    },
    {
      name: { fr: 'Partir', en: 'Leaving' },
      values: {
        swirl: {
          fr: 'Formats standard : Git, images OCI, sauvegardes PostgreSQL/MongoDB et export OpenTofu ; plan de sortie documenté (répétition bout en bout prévue)',
          en: 'Standard formats: Git, OCI images, PostgreSQL/MongoDB dumps and OpenTofu export; documented exit plan (end-to-end drill on the roadmap)',
        },
        hyperscaler: {
          fr: 'Les services gérés ont leurs propres API ; en partir implique de réécrire ces intégrations',
          en: 'Managed services have their own APIs; leaving means rewriting those integrations',
        },
        paas: {
          fr: 'Code portable, mais pipelines, autoscaling et add-ons propres au PaaS sont à remplacer',
          en: 'Code is portable, but PaaS-specific buildpacks, autoscaling and add-ons must be replaced',
        },
        oscloud: {
          fr: 'Composants open source et formats standard ; migration vers un autre hébergeur plus simple que depuis un hyperscaler',
          en: 'Open-source components and standard formats; moving to another host is simpler than leaving a hyperscaler',
        },
        kubernetes: {
          fr: 'Composants standard, que vous maîtrisez',
          en: 'Standard components that you control',
        },
        saas: {
          fr: 'Un export par éditeur, au format qu’il propose',
          en: 'One export per vendor, in the format it offers',
        },
      },
    },
  ] satisfies { name: Bilingual; values: Record<Option, Bilingual> }[],
  choose: [
    {
      option: 'hyperscaler',
      text: {
        fr: 'Pour des régions dans le monde entier, une capacité qui varie fortement d’une heure à l’autre ou un service géré spécialisé que Swirl Cloud n’inclut pas.',
        en: 'For regions worldwide, capacity that swings sharply from hour to hour, or a specialized managed service that Swirl Cloud does not include.',
      },
    },
    {
      option: 'paas',
      text: {
        fr: 'Pour déployer vite par git push avec facturation à la seconde et zéro serveur à dimensionner, sans besoin d’usine logicielle complète ni de suite métier auto-hébergée.',
        en: 'To deploy fast with git push, per-second billing and no servers to size, when you do not need a full self-hosted software factory or company app suite.',
      },
    },
    {
      option: 'oscloud',
      text: {
        fr: 'Pour louer uniquement des VMs, des bases gérées ou des clusters Kubernetes à l’usage sur bare metal européen, sans suite d’entreprise ni preuves de conformité intégrées.',
        en: 'To rent only VMs, managed databases or Kubernetes clusters billed by usage on European bare metal, without a company app suite or built-in compliance evidence.',
      },
    },
    {
      option: 'kubernetes',
      text: {
        fr: 'Si vous avez une équipe plateforme dédiée et des besoins sur mesure que des composants assemblés un à un servent mieux.',
        en: 'If you have a dedicated platform team and bespoke needs that hand-picked components serve better.',
      },
    },
    {
      option: 'saas',
      text: {
        fr: 'Pour un outil précis, utilisé tout de suite, sans rien héberger.',
        en: 'For one specific tool, used right away, with nothing to host.',
      },
    },
    {
      option: 'swirl',
      text: {
        fr: 'Pour héberger vos applications, vos outils d’entreprise et vos modèles d’IA open source sur vos serveurs, à coût fixe, avec les preuves attendues par vos auditeurs. Ne convient pas si vous cherchez une élasticité mondiale à la seconde ou un service entièrement opéré par Swirl dès aujourd’hui.',
        en: 'To host your applications, company tools and open-source AI models on your own servers, at a fixed cost, with the evidence your auditors expect. Not the right fit if you need worldwide per-second elasticity or a fully Swirl-operated managed cloud today.',
      },
    },
  ] satisfies { option: Option; text: Bilingual }[],
};
