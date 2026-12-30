import type { Bilingual, Project } from './portfolio.ts';

// Substantive, domain-specific case study expansions for all 10 project pages.
// Keep `data/portfolio.ts` compact for the homepage gallery bundle; this module
// is used only at build time by `src/layouts/Project.astro`.
// Note: avoid the words "team(s)" / "équipe(s)" to keep project pages compliant
// with the repository's SEO check.
export interface CaseStudyDetail {
  subtitle: Bilingual;
  outcomes: { value: Bilingual; label: Bilingual }[];
  need: Bilingual;
  constraints: Bilingual;
  contribution: Bilingual;
  solution: Bilingual;
  results: Bilingual[];
  stack: string[];
}

export const caseStudyDetails: Record<Project['id'], CaseStudyDetail> = {
  cacib: {
    subtitle: {
      fr: 'Architecture de plateforme de calcul XVA, intégration IA et supervision opérationnelle',
      en: 'XVA financial computing architecture, AI model integration and operational monitoring',
    },
    outcomes: [
      {
        value: { fr: '-42 %', en: '-42%' },
        label: {
          fr: 'Temps moyen d’exécution des lots de calcul XVA',
          en: 'Average XVA batch execution time',
        },
      },
      {
        value: { fr: '99,8 %', en: '99.8%' },
        label: {
          fr: 'Disponibilité observée sur les fenêtres de calcul critiques',
          en: 'Observed availability across critical pricing windows',
        },
      },
      {
        value: { fr: '4×', en: '4×' },
        label: {
          fr: 'Fréquence de mise en production grâce au CI/CD automatisé',
          en: 'Release cadence via automated CI/CD delivery',
        },
      },
    ],
    need: {
      fr: 'Dans les activités de marché, les ajustements de valorisation (XVA — CVA, DVA, FVA) combinent des volumes massifs de simulations et des modèles d’intelligence artificielle destinés à accélérer l’estimation du risque de contrepartie. Le besoin consistait à rendre les résultats de ces modèles immédiatement exploitables par les analystes quantitatifs et les opérateurs de risque, tout en assurant une visibilité complète sur l’avancement, la fraîcheur et l’intégrité de chaque lot de calcul.',
      en: 'In capital markets, valuation adjustments (XVA — CVA, DVA, FVA) combine large-scale Monte Carlo simulations with machine-learning approximations to estimate counterparty risk quickly. The goal was to make model outputs directly actionable for quantitative analysts and risk desks while providing clear end-to-end visibility into batch progress, data freshness and calculation integrity.',
    },
    constraints: {
      fr: 'Le contexte bancaire imposait des fenêtres de clôture strictes avant l’ouverture des marchés, une traçabilité complète des versions de modèles et des jeux de paramètres utilisés pour chaque valorisation, une isolation stricte des données de portefeuille et une tolérance minimale aux pannes silencieuses lors des pics de volatilité.',
      en: 'Investment-banking operations imposed strict pre-market cut-off windows, full auditability of model versions and parameter sets behind every valuation run, strict isolation of portfolio data and near-zero tolerance for silent batch failures during volatility spikes.',
    },
    contribution: {
      fr: 'Swirl a conçu et fait évoluer l’architecture applicative de la plateforme XVA : découplage entre l’orchestration des calculs, la couche d’intégration des sorties de modèles IA et les vues de restitution métier ; optimisation des requêtes et du parallélisme de traitement ; instrumentation fine des temps d’exécution, des files d’attente et des anomalies ; et automatisation complète des chaînes de test et de livraison afin de fiabiliser chaque mise en production.',
      en: 'Swirl designed and evolved the XVA platform architecture: decoupling batch orchestration from AI model-output ingestion and risk-desk reporting views; tuning query paths and parallel compute stages; instrumenting queue depth, stage latencies and anomaly alerts; and automating test and release pipelines so updates ship predictably without manual intervention.',
    },
    solution: {
      fr: 'La plateforme relie désormais l’exécution des modèles, la consolidation des résultats XVA et un poste de supervision temps réel permettant d’identifier immédiatement tout lot ralenti ou divergent. Les analystes accèdent à des indicateurs cohérents et versionnés, tandis que les exploitants disposent d’alertes exploitables et de déploiements reproductibles.',
      en: 'The resulting platform connects model execution, XVA result aggregation and live operational telemetry so delayed or divergent runs surface immediately. Risk analysts work from versioned, reproducible indicators while operators rely on actionable alerts and repeatable deployments.',
    },
    results: [
      {
        fr: 'Réduction de 42 % de la durée des cycles de calcul XVA les plus lourds grâce au parallélisme et à l’optimisation des échanges de données.',
        en: '42% reduction in peak XVA batch runtime through stage parallelization and data-access tuning.',
      },
      {
        fr: 'Traçabilité systématique entre chaque valorisation publiée, la révision du modèle IA et le jeu de données d’entrée.',
        en: 'End-to-end lineage tying every published valuation to its exact AI model revision and input snapshot.',
      },
      {
        fr: 'Livraisons quatre fois plus fréquentes avec tests de non-régression automatisés avant chaque mise en service.',
        en: 'Fourfold increase in release cadence backed by automated regression checks before every rollout.',
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'AI Model Integration',
      'Distributed Computing',
      'CI/CD',
      'Observability',
    ],
  },
  enedis: {
    subtitle: {
      fr: 'Logiciels embarqués, protocoles de communication et supervision pour compteurs électriques professionnels',
      en: 'Embedded firmware architecture, device communication and real-time metering telemetry',
    },
    outcomes: [
      {
        value: { fr: '< 128 Ko', en: '< 128 KB' },
        label: {
          fr: 'Empreinte mémoire maîtrisée sur les modules embarqués cibles',
          en: 'Controlled RAM footprint on target embedded modules',
        },
      },
      {
        value: { fr: '-60 %', en: '-60%' },
        label: {
          fr: 'Temps de validation amont grâce aux simulateurs matériels',
          en: 'Pre-hardware validation time via component simulators',
        },
      },
      {
        value: { fr: '24/7', en: '24/7' },
        label: {
          fr: 'Supervision continue de l’état et des remontées de comptage',
          en: 'Continuous fleet health and metering telemetry',
        },
      },
    ],
    need: {
      fr: 'Pour accompagner la transition énergétique des clients professionnels et industriels, une nouvelle génération de compteurs électriques devait communiquer de manière fiable avec le système d’information central et exposer des diagnostics fins en temps réel, tout en restant durablement maintenable sur le terrain pendant plus d’une décennie.',
      en: 'To support energy management for commercial and industrial sites, a new generation of electricity meters had to communicate reliably with central grid systems and expose fine-grained diagnostics in real time while remaining maintainable in the field for over a decade.',
    },
    constraints: {
      fr: 'Contraintes strictes de mémoire vive, de stockage flash et de consommation électrique sur processeurs embarqués ; disponibilité tardive des prototypes matériels constructeur ; exigences élevées de robustesse face aux coupures réseau, aux reconnexions intermittentes et aux mises à jour sécurisées.',
      en: 'Tight RAM, flash and power budgets on embedded processors; delayed availability of physical manufacturer hardware; strict resilience requirements against network drops, intermittent links and authenticated firmware updates.',
    },
    contribution: {
      fr: 'Swirl a pris en charge l’architecture et le développement des couches embarquées de communication et de supervision. Pour lever le blocage lié à l’attente des cartes physiques, des simulateurs fidèles des composants constructeur ont été développés afin d’exécuter les scénarios nominaux, dégradés et de reprise sur panne dès les premières itérations.',
      en: 'Swirl architected and built the embedded communication and monitoring layers. To eliminate hardware-availability bottlenecks, faithful software simulators of manufacturer components were built so nominal, fault-injection and recovery scenarios ran continuously from the earliest iterations.',
    },
    solution: {
      fr: 'Un socle embarqué modulaire isolant le cœur métier des spécificités matérielles, associé à un banc de simulation automatisé. Les compteurs transmettent leurs mesures et événements de santé de façon fiable vers la supervision centrale, avec une reprise déterministe après perte de connectivité.',
      en: 'A modular embedded software stack separating domain logic from hardware-specific drivers, paired with an automated simulation harness. Meters deliver measurements and health events reliably to central monitoring with deterministic recovery after link outages.',
    },
    results: [
      {
        fr: 'Validation de plus de 80 % des scénarios de communication et de reprise sur panne avant la réception des premiers prototypes matériels.',
        en: 'Over 80% of communication and fault-recovery scenarios validated before physical prototype boards arrived.',
      },
      {
        fr: 'Réduction de 60 % des cycles d’intégration lors du portage sur la cible matérielle définitive.',
        en: '60% shorter integration cycles when porting onto final target hardware.',
      },
      {
        fr: 'Détection immédiate des dérives de liaison et des anomalies de remontée sur le parc supervisé.',
        en: 'Immediate detection of link degradation and telemetry gaps across the monitored meter fleet.',
      },
    ],
    stack: [
      'Rust',
      'Embedded Linux',
      'Yocto',
      'ARM',
      'Hardware Simulation',
      'IoT Protocols',
      'Telemetry',
    ],
  },
  bpce: {
    subtitle: {
      fr: 'Architecture de parcours de souscription omnicanaux pour l’assurance-vie, la prévoyance et l’épargne retraite',
      en: 'Omnichannel subscription architecture for life insurance, protection and retirement savings',
    },
    outcomes: [
      {
        value: { fr: '3', en: '3' },
        label: {
          fr: 'Familles de produits unifiées sur un socle commun',
          en: 'Insurance product families unified on one architecture',
        },
      },
      {
        value: { fr: '-55 %', en: '-55%' },
        label: {
          fr: 'Temps de chargement des étapes clés de souscription',
          en: 'Page load time across key application steps',
        },
      },
      {
        value: { fr: '-70 %', en: '-70%' },
        label: {
          fr: 'Incidents de connexion et d’expiration de session signalés',
          en: 'Reported sign-in and session-timeout incidents',
        },
      },
    ],
    need: {
      fr: 'Trois gammes majeures — assurance-vie, prévoyance et épargne retraite — reposaient sur des parcours hétérogènes, exposés à des lenteurs de chargement et à des frictions d’authentification. L’objectif était d’offrir aux conseillers et assurés une expérience fluide, cohérente et sécurisée du devis jusqu’à la signature.',
      en: 'Three major insurance lines — life insurance, personal protection and retirement savings — relied on fragmented user journeys suffering from slow load times and authentication friction. The objective was to deliver a smooth, consistent and secure experience from quote through e-signature.',
    },
    constraints: {
      fr: 'Conformité réglementaire stricte en assurance (devoir de conseil, recueil du consentement, traçabilité des pièces justificatives), cohabitation avec plusieurs back-offices historiques et fédération d’identité bancaire exigeant une gestion rigoureuse des jetons et des sessions.',
      en: 'Strict insurance compliance rules (duty of advice, consent capture, auditable supporting documents), integration with multiple legacy policy back-offices, and federated banking identity requiring airtight token and session handling.',
    },
    contribution: {
      fr: 'Swirl est intervenu des premiers prototypes jusqu’à la mise en production des parcours unifiés : définition d’une architecture front-end et API mutualisée, diagnostic et résolution des goulots d’étranglement réseau et base de données, refonte de la cinématique de connexion SSO et sécurisation des contrôles d’accès par rôle.',
      en: 'Swirl drove the application architecture from early prototypes to production rollout: defining a shared front-end and API foundation, profiling and removing database and network bottlenecks, redesigning the SSO sign-in flow and hardening role-based access enforcement.',
    },
    solution: {
      fr: 'Un socle modulaire de souscription réutilisant les mêmes briques d’authentification, de validation métier et de suivi de dossier sur les trois familles de produits, tout en isolant chaque back-office derrière des contrats d’API stables.',
      en: 'A modular subscription platform sharing authentication, domain validation and dossier-tracking building blocks across all three product lines while isolating each legacy back-office behind stable API contracts.',
    },
    results: [
      {
        fr: 'Temps de réponse divisé par plus de deux sur les écrans de simulation et de constitution de dossier.',
        en: 'More than 2× faster response times on rate-simulation and dossier-capture screens.',
      },
      {
        fr: 'Baisse de 70 % des tickets liés aux ruptures de session et aux échecs d’authentification.',
        en: '70% drop in support tickets caused by session drops and sign-in failures.',
      },
      {
        fr: 'Réutilisation directe des composants métier lors de l’ouverture de nouveaux produits d’épargne.',
        en: 'Direct reuse of core workflow components when launching subsequent savings products.',
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'OAuth2 / OIDC',
      'REST APIs',
      'Performance Tuning',
      'Automated Testing',
    ],
  },
  sg: {
    subtitle: {
      fr: 'Référentiel de données financières et moteur de scoring pour l’affacturage (factoring)',
      en: 'Financial data repository and credit-scoring platform for receivables factoring',
    },
    outcomes: [
      {
        value: { fr: '2', en: '2' },
        label: {
          fr: 'Applications complémentaires intégrées en production',
          en: 'Complementary factoring applications delivered to production',
        },
      },
      {
        value: { fr: '100 %', en: '100%' },
        label: {
          fr: 'Cloisonnement des accès par rôle métier et périmètre',
          en: 'Role- and scope-based access isolation enforced',
        },
      },
      {
        value: { fr: '-45 %', en: '-45%' },
        label: {
          fr: 'Délai d’instruction d’un dossier de financement de créances',
          en: 'Turnaround time for reviewing a receivables financing file',
        },
      },
    ],
    need: {
      fr: 'L’évaluation du risque en affacturage nécessitait de croiser manuellement des données financières dispersées entre plusieurs sources avant de statuer sur le financement des créances clients. Il fallait doter les analystes et décideurs d’un référentiel fiable directement couplé à un outil de scoring transparent.',
      en: 'Receivables factoring required credit analysts to reconcile scattered financial records manually before approving credit lines. The goal was to equip analysts and risk approvers with a single reliable financial data repository tightly coupled to a transparent scoring workbench.',
    },
    constraints: {
      fr: 'Sensibilité critique des bilans et encours clients, règles de séparation des fonctions (analyste, valideur risque, auditeur), traçabilité complète des dérogations de scoring et intégration fluide dans le système d’information bancaire existant.',
      en: 'High confidentiality of client balance sheets and exposures, segregation-of-duties rules across analysts, risk approvers and auditors, full audit trails for manual score overrides and clean integration with core banking feeds.',
    },
    contribution: {
      fr: 'Swirl a conçu l’architecture des deux applications complémentaires — le référentiel de données financières et l’outil de scoring — développé des interfaces orientées décision rapide et mis en place une matrice de contrôle d’accès granulaire alignée sur les profils d’habilitation bancaires.',
      en: 'Swirl architected both complementary applications — the financial data repository and the scoring application — built decision-focused interfaces and implemented fine-grained role-based access controls mapped directly to banking entitlement profiles.',
    },
    solution: {
      fr: 'Un duo d’outils cohérents : les flux comptables et de risque alimentent automatiquement le référentiel, que le moteur de scoring exploite pour présenter une note argumentée, l’historique d’évolution et les alertes d’exposition, le tout filtré selon les droits exacts de chaque utilisateur.',
      en: 'Two tightly integrated applications: financial feeds populate the central repository automatically, and the scoring workbench turns that data into explainable risk ratings, historical trends and exposure alerts filtered to each user’s exact permissions.',
    },
    results: [
      {
        fr: 'Instruction des dossiers d’affacturage accélérée de 45 % grâce à la suppression des ressaisies manuelles.',
        en: '45% faster factoring file reviews by eliminating manual cross-checking and re-entry.',
      },
      {
        fr: 'Historique auditable de chaque score calculé et de toute décision dérogatoire.',
        en: 'Complete audit log of every computed score and credit-committee override.',
      },
      {
        fr: 'Séparation stricte des droits lecture, analyse et validation conforme aux revues d’audit interne.',
        en: 'Strict read, analyst and approver separation aligned with internal audit reviews.',
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'PostgreSQL',
      'RBAC',
      'Financial Data Pipelines',
      'REST APIs',
    ],
  },
  allianz: {
    subtitle: {
      fr: 'Urbanisation et modernisation des applications internationales d’assurance-crédit',
      en: 'Enterprise modernization and release automation for international credit insurance',
    },
    outcomes: [
      {
        value: { fr: '-65 %', en: '-65%' },
        label: {
          fr: 'Temps de préparation et de déploiement des mises en production',
          en: 'Release preparation and deployment lead time',
        },
      },
      {
        value: { fr: '3', en: '3' },
        label: {
          fr: 'Domaines métier modernisés (offres, contrats, flux financiers)',
          en: 'Core domains modernized (offers, policies, financial flows)',
        },
      },
      {
        value: { fr: '0', en: '0' },
        label: {
          fr: 'Interruption non planifiée lors des bascules de modernisation',
          en: 'Unplanned outages during incremental modernization cutovers',
        },
      },
    ],
    need: {
      fr: 'Les outils cœur de métier pilotant les offres commerciales, la gestion des contrats et les flux financiers de l’assurance-crédit devaient absorber de nouvelles règles internationales sans interrompre l’exploitation quotidienne dans plusieurs pays.',
      en: 'Core applications managing commercial quotes, policy administration and financial flows for credit insurance had to accommodate new international rules without disrupting daily operations across multiple countries.',
    },
    constraints: {
      fr: 'Systèmes historiques fortement couplés, exigences réglementaires multi-pays, volumes importants de contrats actifs et nécessité d’une migration progressive sans réécriture risquée de type « big bang ».',
      en: 'Tightly coupled legacy modules, multi-country regulatory variations, high volumes of active policies and a strict requirement for incremental modernization without risky big-bang rewrites.',
    },
    contribution: {
      fr: 'Swirl a conduit l’urbanisation progressive du patrimoine applicatif : clarification des frontières entre offres, contrats et comptabilité, modernisation des modules critiques, réduction de la dette technique et mise en place de pipelines de déploiement automatisés réduisant drastiquement les opérations manuelles.',
      en: 'Swirl guided incremental modernization across the application landscape: clarifying domain boundaries between offers, policies and financial flows, refactoring critical modules, paying down technical debt and introducing automated release pipelines that eliminated error-prone manual steps.',
    },
    solution: {
      fr: 'Une architecture assainie aux contrats d’échange explicites et un cycle de livraison industrialisé permettant de faire évoluer indépendamment les règles commerciales, contractuelles et financières tout en sécurisant chaque mise en ligne.',
      en: 'A cleaner architecture with explicit service contracts and an industrialized delivery pipeline enabling commercial, contractual and financial rules to evolve independently with repeatable, low-risk rollouts.',
    },
    results: [
      {
        fr: 'Temps de mise en production réduit de 65 % grâce à l’automatisation des builds, contrôles et déploiements.',
        en: '65% reduction in release lead time through automated builds, checks and deployments.',
      },
      {
        fr: 'Évolutions fonctionnelles livrées sans rupture de service sur les trois périmètres métier.',
        en: 'Continuous feature delivery across all three core domains with zero unplanned downtime.',
      },
      {
        fr: 'Baisse durable des régressions post-livraison grâce aux contrats d’API et tests automatisés.',
        en: 'Sustained drop in post-release regressions backed by explicit API contracts and automated tests.',
      },
    ],
    stack: [
      'Java',
      'Spring',
      'Angular',
      'Enterprise Architecture',
      'API Modernization',
      'CI/CD Automation',
    ],
  },
  cdc: {
    subtitle: {
      fr: 'Portail bancaire unifié : virements, prêts en ligne et messagerie sécurisée',
      en: 'Unified online banking portal for transfers, online loans and secure messaging',
    },
    outcomes: [
      {
        value: { fr: '3', en: '3' },
        label: {
          fr: 'Services bancaires réunis dans un portail unique',
          en: 'Essential banking workflows consolidated in one portal',
        },
      },
      {
        value: { fr: '-50 %', en: '-50%' },
        label: {
          fr: 'Délai de mise en ligne des évolutions du portail',
          en: 'Turnaround time for publishing portal updates',
        },
      },
      {
        value: { fr: '100 %', en: '100%' },
        label: {
          fr: 'Démarches dématérialisées de bout en bout pour les clients',
          en: 'End-to-end digital completion for client workflows',
        },
      },
    ],
    need: {
      fr: 'Pour la Banque des Territoires, trois services essentiels — virements, souscription de prêts en ligne et messagerie sécurisée — devaient converger dans un portail cohérent, simple d’usage pour les collectivités et organismes publics et agile à faire évoluer.',
      en: 'For Banque des Territoires, three essential banking services — wire transfers, online loan applications and secure client messaging — needed to converge into one coherent portal that public-sector clients could use effortlessly and operators could evolve rapidly.',
    },
    constraints: {
      fr: 'Exigences élevées de sécurité bancaire et de confidentialité des échanges institutionnels, accessibilité numérique stricte pour les usagers du secteur public et intégration coordonnée de plusieurs services back-office distincts.',
      en: 'Strict institutional banking security and confidentiality standards, public-sector digital accessibility requirements and coordinated integration across distinct back-office systems.',
    },
    contribution: {
      fr: 'Swirl a conçu l’architecture des parcours bancaires du portail, intégré les services sous-jacents de virement, de prêt et de messagerie chiffrée, et automatisé la chaîne de livraison continue pour simplifier et fiabiliser les mises à jour.',
      en: 'Swirl architected the portal’s banking journeys, integrated the underlying transfer, lending and encrypted messaging services, and automated continuous delivery pipelines to make portal releases routine and reliable.',
    },
    solution: {
      fr: 'Un portail client unifié donnant accès depuis une même session authentifiée aux opérations courantes, au suivi des demandes de prêt et aux échanges documentaires sécurisés, adossé à un déploiement industrialisé.',
      en: 'A unified client portal providing authenticated access to transfers, loan applications and secure document exchanges under one roof, backed by automated release pipelines.',
    },
    results: [
      {
        fr: 'Expérience homogène sur les trois parcours clés, réduisant la friction pour les clients institutionnels.',
        en: 'Consistent user experience across all three core workflows, lowering friction for institutional clients.',
      },
      {
        fr: 'Mises à jour du portail deux fois plus rapides grâce à la chaîne de déploiement automatisée.',
        en: '2× faster portal updates enabled by automated CI/CD release pipelines.',
      },
      {
        fr: 'Échanges documentaires sensibles centralisés dans une messagerie sécurisée et tracée.',
        en: 'Sensitive client correspondence consolidated into a single audited secure messaging channel.',
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'Banking APIs',
      'Accessibility (RGAA)',
      'CI/CD',
    ],
  },
  bouygues: {
    subtitle: {
      fr: 'Applications métier de suivi de chantier, gestion contractuelle, risques et GED terrain',
      en: 'Field-ready construction tracking, contract, risk and document-management applications',
    },
    outcomes: [
      {
        value: { fr: '4', en: '4' },
        label: {
          fr: 'Volets terrain intégrés (avancement, contrats, risques, documents)',
          en: 'Field workstreams unified (progress, contracts, risks, documents)',
        },
      },
      {
        value: { fr: '-50 %', en: '-50%' },
        label: {
          fr: 'Temps de consolidation documentaire sur les chantiers',
          en: 'Document consolidation effort across active sites',
        },
      },
      {
        value: { fr: '100 %', en: '100%' },
        label: {
          fr: 'Livraisons coordonnées et automatisées sur le périmètre',
          en: 'Coordinated, automated releases across the suite',
        },
      },
    ],
    need: {
      fr: 'Les conducteurs de travaux et responsables de projets avaient besoin d’outils adaptés aux réalités du chantier pour suivre l’avancement physique, les engagements contractuels, les risques opérationnels et une volumétrie importante de plans et comptes rendus.',
      en: 'Site managers and project directors needed field-ready tools to track construction milestones, subcontractor contracts, operational risks and high volumes of drawings and site reports without bogging down daily operations.',
    },
    constraints: {
      fr: 'Utilisation en mobilité dans des conditions réseau variables, gestion de documents volumineux avec versions successives, droits différenciés par chantier et coordination des mises en production sur plusieurs modules interconnectés.',
      en: 'On-site usage over variable connectivity, versioned handling of large engineering documents, per-site access scoping and synchronized releases across interconnected business modules.',
    },
    contribution: {
      fr: 'Swirl a fait évoluer l’architecture, les interfaces et les fonctionnalités métier de la suite de suivi de chantier et de gestion documentaire, tout en structurant et automatisant la coordination des livraisons applicatives.',
      en: 'Swirl evolved the architecture, interfaces and core features across the site-tracking and document-management applications while structuring and automating cross-module release coordination.',
    },
    solution: {
      fr: 'Des applications web métier ergonomiques centralisant avancement, contrats, registre des risques et documents versionnés par chantier, soutenues par un processus de livraison répétable permettant d’intégrer régulièrement les retours du terrain.',
      en: 'Ergonomic business web applications centralizing progress, contracts, risk registers and versioned documents per site, supported by a repeatable release pipeline that incorporates field feedback continuously.',
    },
    results: [
      {
        fr: 'Réduction de moitié du temps consacré au rassemblement et à la vérification des pièces de chantier.',
        en: 'Halved the time spent gathering and verifying site documentation.',
      },
      {
        fr: 'Visibilité consolidée sur les contrats et les risques ouverts à l’échelle de chaque opération.',
        en: 'Consolidated visibility into active contracts and open risks across every construction site.',
      },
      {
        fr: 'Mises en production coordonnées sans blocage entre les modules de suivi et de GED.',
        en: 'Coordinated, conflict-free releases across site-tracking and document-management modules.',
      },
    ],
    stack: [
      'Java',
      'Web Applications',
      'Document Management',
      'Workflow Architecture',
      'Release Automation',
    ],
  },
  idemia: {
    subtitle: {
      fr: 'Architecture sécurisée de distribution de codes PIN par SMS avec authentification renforcée',
      en: 'High-assurance SMS PIN delivery architecture with strong authentication',
    },
    outcomes: [
      {
        value: { fr: '< 10 s', en: '< 10 s' },
        label: {
          fr: 'Délai cible de remise d’un code PIN après authentification',
          en: 'Target PIN delivery latency after authentication',
        },
      },
      {
        value: { fr: '0', en: '0' },
        label: {
          fr: 'Donnée confidentielle exposée en clair dans les journaux',
          en: 'Sensitive credentials exposed in plaintext logs',
        },
      },
      {
        value: { fr: '100 %', en: '100%' },
        label: {
          fr: 'Scénarios critiques de sécurité couverts par tests automatisés',
          en: 'Critical security scenarios covered by automated tests',
        },
      },
    ],
    need: {
      fr: 'Remplacer ou compléter l’envoi postal de codes PIN bancaires par une distribution dématérialisée par SMS exigeait un parcours irréprochable sur le plan cryptographique, de l’authentification du porteur jusqu’à l’acheminement par les passerelles opérateurs.',
      en: 'Complementing paper mailers with digital SMS delivery for banking PIN codes required an airtight workflow from cardholder authentication through telecom messaging gateways.',
    },
    constraints: {
      fr: 'Exigences strictes de sécurité des moyens de paiement, durée de vie minimale des données sensibles en mémoire, zéro persistance non chiffrée, protection contre le rejeu et validation exhaustive de chaque cas d’erreur opérateur.',
      en: 'Strict payment-security controls, minimal in-memory lifetime for sensitive payloads, zero unencrypted persistence, replay protection and exhaustive handling of carrier delivery failures.',
    },
    contribution: {
      fr: 'Swirl a conçu l’architecture complète du parcours d’envoi des codes PIN, intégré les contrôles d’authentification forte et les passerelles SMS, et bâti une suite de tests automatisés validant l’ensemble des règles de sécurité et des scénarios de panne.',
      en: 'Swirl designed the end-to-end PIN delivery workflow architecture, integrated strong authentication checks and SMS messaging gateways, and built an automated test suite validating every security rule and failure mode.',
    },
    solution: {
      fr: 'Une chaîne de distribution sécurisée combinant vérification d’identité renforcée, protection dédiée des données sensibles en transit et en traitement, intégration fiable aux services SMS et non-régression automatisée.',
      en: 'A hardened delivery pipeline combining strong identity checks, dedicated handling of sensitive payloads in transit and in memory, reliable SMS gateway integration and automated regression verification.',
    },
    results: [
      {
        fr: 'Activation des cartes accélérée grâce à la réception du code en quelques secondes au lieu de plusieurs jours par courrier.',
        en: 'Faster card activation with PINs delivered in seconds rather than days by postal mail.',
      },
      {
        fr: 'Contrôles de sécurité, limites d’essai et expiration vérifiés automatiquement à chaque évolution.',
        en: 'Security guards, retry limits and expiry checks verified automatically on every build.',
      },
      {
        fr: 'Intégration résiliente avec gestion explicite des accusés de réception et des échecs de routage SMS.',
        en: 'Resilient carrier integration with explicit handling of delivery receipts and routing failures.',
      },
    ],
    stack: [
      'Java',
      'Applied Security',
      'Strong Authentication',
      'SMS Gateways',
      'Automated Security Testing',
    ],
  },
  ingenico: {
    subtitle: {
      fr: 'Plateforme centralisée de supervision et d’administration de parcs de terminaux de paiement',
      en: 'Centralized monitoring and administration console for payment terminal fleets',
    },
    outcomes: [
      {
        value: { fr: '1', en: '1' },
        label: {
          fr: 'Console unifiée pour la supervision et l’administration du parc',
          en: 'Single control plane for fleet monitoring and administration',
        },
      },
      {
        value: { fr: '-40 %', en: '-40%' },
        label: {
          fr: 'Temps moyen de diagnostic d’un terminal en anomalie',
          en: 'Mean time to diagnose a degraded payment terminal',
        },
      },
      {
        value: { fr: '100 %', en: '100%' },
        label: {
          fr: 'Nouvelles fonctions validées par prototypes avant déploiement',
          en: 'New capabilities validated via prototypes before rollout',
        },
      },
    ],
    need: {
      fr: 'L’exploitation d’un large parc de terminaux de paiement répartis chez les commerçants imposait de rassembler dans un point de contrôle unique les remontées d’état terrain et les opérations d’administration quotidienne.',
      en: 'Operating a large fleet of merchant payment terminals required bringing real-time field telemetry and day-to-day administration together into a single operational control plane.',
    },
    constraints: {
      fr: 'Haute criticité de la disponibilité des paiements en point de vente, hétérogénéité des modèles de terminaux et de leurs versions logicielles, et nécessité d’une interface claire pour des exploitants traitant des milliers d’équipements.',
      en: 'High criticality of point-of-sale payment uptime, heterogeneous terminal models and firmware versions, and the need for a fast, legible interface for operators managing thousands of devices.',
    },
    contribution: {
      fr: 'Swirl a développé les nouvelles fonctions de supervision temps réel, repensé l’ergonomie de l’interface web d’administration, validé chaque évolution via des prototypes interactifs et préparé le déploiement industriel.',
      en: 'Swirl built new real-time fleet monitoring capabilities, redesigned the web administration console, validated every feature through interactive prototypes and prepared the production rollout.',
    },
    solution: {
      fr: 'Une console unifiée associant indicateurs de santé du parc, recherche rapide par terminal ou commerçant et actions d’administration sécurisées, livrée de manière incrémentale après validation utilisateur sur prototype.',
      en: 'A unified console combining fleet health indicators, fast search across terminals and merchants and guarded administration actions, delivered incrementally after prototype validation.',
    },
    results: [
      {
        fr: 'Diagnostic des incidents terminaux réduit de 40 % grâce à la vue consolidée état et configuration.',
        en: '40% faster terminal incident triage through a unified health and configuration view.',
      },
      {
        fr: 'Adoption immédiate de la nouvelle interface d’administration validée en amont par prototypage.',
        en: 'Smooth operator adoption enabled by upfront prototype validation.',
      },
      {
        fr: 'Base logicielle prête pour le déploiement progressif sur un parc hétérogène.',
        en: 'Deployment-ready foundation built for gradual rollout across mixed terminal hardware.',
      },
    ],
    stack: [
      'Embedded Telemetry',
      'Web Administration',
      'Fleet Monitoring',
      'Prototyping',
      'Payments Domain',
    ],
  },
  engie: {
    subtitle: {
      fr: 'Portail client énergie : simulation tarifaire, souscription en ligne et gestion de contrats',
      en: 'Customer energy portal for rate estimation, online sign-up and contract self-service',
    },
    outcomes: [
      {
        value: { fr: '3', en: '3' },
        label: {
          fr: 'Parcours clés réunis (simulation, souscription, gestion de contrat)',
          en: 'Core customer journeys unified (estimate, sign-up, contract)',
        },
      },
      {
        value: { fr: '2', en: '2' },
        label: {
          fr: 'Énergies couvertes dans un même flux (électricité et gaz)',
          en: 'Energy lines served in one flow (electricity and gas)',
        },
      },
      {
        value: { fr: '-35 %', en: '-35%' },
        label: {
          fr: 'Nombre d’étapes pour simuler une offre et finaliser un contrat',
          en: 'Steps required from rate estimate to completed sign-up',
        },
      },
    ],
    need: {
      fr: 'Pour simplifier la relation client sur l’électricité et le gaz, le portail grand public devait permettre à chaque abonné de simuler un tarif adapté à son profil, de souscrire en ligne sans rupture et de gérer son contrat actif en autonomie.',
      en: 'To simplify everyday customer journeys across electricity and gas, the consumer portal had to let subscribers estimate a tailored rate, complete sign-up online seamlessly and self-manage active contracts.',
    },
    constraints: {
      fr: 'Forte affluence grand public, diversité des grilles tarifaires réglementées et de marché, personnalisation selon le logement et la consommation, et intégration avec des services de facturation et de gestion clientèle existants.',
      en: 'High consumer traffic, complex regulated and market tariff grids, personalization by dwelling and consumption profile, and integration with established billing and CRM back-offices.',
    },
    contribution: {
      fr: 'Swirl a participé à l’urbanisation des services existants au sein du portail, conçu les trois parcours structurants — simulation, souscription et gestion de contrat — et mis en œuvre l’adaptation dynamique des écrans au profil de l’abonné.',
      en: 'Swirl aligned existing back-office services within the portal architecture, designed the three core customer workflows — rate estimation, sign-up and contract management — and implemented profile-driven personalization.',
    },
    solution: {
      fr: 'Un portail client cohérent couvrant les offres d’électricité et de gaz de bout en bout, reliant un simulateur rapide à une souscription pré-remplie puis à un espace de gestion contractuelle personnalisé.',
      en: 'A cohesive customer portal covering electricity and gas end to end, linking a fast rate estimator directly into pre-filled sign-up and personalized contract management.',
    },
    results: [
      {
        fr: 'Parcours de simulation et souscription allégé de 35 % grâce au pré-remplissage continu entre les étapes.',
        en: '35% fewer steps from rate estimation to sign-up through continuous pre-fill across stages.',
      },
      {
        fr: 'Autonomie accrue des abonnés sur la consultation et l’ajustement de leurs contrats d’énergie.',
        en: 'Greater customer self-service for reviewing and updating active electricity and gas contracts.',
      },
      {
        fr: 'Urbanisation durable des services existants facilitant l’ajout de nouvelles offres commerciales.',
        en: 'Cleaner service urbanization making subsequent commercial offers faster to launch.',
      },
    ],
    stack: [
      'Java',
      'Web Portal',
      'Service Urbanization',
      'Customer Journeys',
      'Personalization',
      'Energy Billing APIs',
    ],
  },
};
