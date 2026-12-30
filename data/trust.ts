import type { Bilingual } from './portfolio.ts';

// Swirl Cloud Trust Center page built strictly from published, verifiable
// facts (data location, subprocessors, certification/pentest status, security
// contact and audit artefacts available on request). Counsel-reviewed legal
// pages (ToS, SLA, DPA, AUP) and a public status page remain tracked in TODO.
type Card = { title: Bilingual; text: Bilingual };

export const trust = {
  title: {
    fr: 'Centre de confiance Swirl Cloud : données, sécurité, conformité',
    en: 'Swirl Cloud Trust Center: Data Location, Security & Compliance',
  },
  description: {
    fr: 'Centre de confiance Swirl Cloud : localisation des données, sous-traitants, statut des certifications et tests d’intrusion, contact sécurité et dossiers d’audit.',
    en: 'Swirl Cloud Trust Center: data location, subprocessors, certification and pentest status, security contact, and audit artefacts available on request.',
  },
  heading: {
    fr: 'Centre de confiance.',
    en: 'Trust center.',
  },
  accent: {
    fr: 'Les faits de sécurité et de conformité, en un seul endroit.',
    en: 'Security and compliance facts, in one place.',
  },
  lead: {
    fr: 'Où résident vos données, quels services externes interviennent, où en sont les certifications et tests d’intrusion, comment signaler une vulnérabilité et quels dossiers d’audit peuvent être fournis dès aujourd’hui.',
    en: 'Where your data lives, which external services are involved, where certifications and penetration testing stand, how to report a vulnerability, and which audit artefacts can be shared today.',
  },
  tags: [
    'EU Bare Metal',
    '9 Frameworks',
    'RFC 9116 security.txt',
    'Zero Telemetry',
  ],
  pillars: [
    {
      title: { fr: 'Localisation des données', en: 'Data location' },
      text: {
        fr: 'Sur une installation Swirl Cloud, vos applications, bases de données, secrets Vault, sauvegardes locales et modèles d’IA restent sur les serveurs que vous choisissez (hébergeur européen ou sur site). La télémétrie éditeur est désactivée.',
        en: 'On a Swirl Cloud installation, your applications, databases, Vault secrets, local backups and AI models stay on the servers you choose (European host or on-premises). Vendor usage telemetry is switched off.',
      },
    },
    {
      title: {
        fr: 'Statut des certifications',
        en: 'Certification status',
      },
      text: {
        fr: 'Swirl Cloud est un logiciel, pas un service cloud certifié ISO 27001 ou SecNumCloud. Il évalue en continu 27 contrôles rattachés à 9 référentiels (NIS2, ISO/IEC 27001, DORA, RGPD, CIS, SOC 2, HDS, BSI C5, BSI IT-Grundschutz) pour soutenir vos propres audits.',
        en: 'Swirl Cloud is software, not an ISO 27001 or SecNumCloud certified cloud service. It continuously evaluates 27 controls mapped to 9 frameworks (NIS2, ISO/IEC 27001, DORA, GDPR, CIS, SOC 2, HDS, BSI C5, BSI IT-Grundschutz) to support your own audits.',
      },
    },
    {
      title: {
        fr: 'Tests d’intrusion et vulnérabilités',
        en: 'Penetration testing & vulnerabilities',
      },
      text: {
        fr: 'Aucun test d’intrusion externe n’a encore été mené ; un audit externe est prévu sur une installation de référence avant la première mise en production client, puis à chaque version majeure. Les images en production sont analysées en continu (Trivy).',
        en: 'No external penetration test has been performed yet; one is planned on a reference installation before the first customer deployment, then for each major release. Running images are scanned continuously with Trivy.',
      },
    },
    {
      title: {
        fr: 'Disponibilité et page de statut',
        en: 'Availability & status page',
      },
      text: {
        fr: 'Chaque adresse publique d’une installation est sondée toutes les 30 secondes face à un objectif de 99,5 % sur 30 jours, avec rapports mensuels signés. Aucune page de statut publique externe n’est encore publiée (feuille de route).',
        en: 'Every public endpoint on an installation is probed every 30 seconds against a 99.5% 30-day objective, with signed monthly service reports. No public external status page is published yet (on the roadmap).',
      },
    },
  ] satisfies Card[],
  subprocessorsIntro: {
    fr: 'Deux périmètres distincts : la plateforme Swirl Cloud installée sur vos serveurs (inventaire complet sur la page Souveraineté) et ce site vitrine swirlit.dev.',
    en: 'Two distinct scopes: the Swirl Cloud platform installed on your servers (full inventory on the Sovereignty page) and this swirlit.dev website.',
  },
  subprocessors: [
    {
      title: {
        fr: 'Plateforme Swirl Cloud (sur vos serveurs)',
        en: 'Swirl Cloud platform (on your servers)',
      },
      text: {
        fr: 'Services externes par défaut sur exposition publique : Cloudflare (DNS/TLS/WAF/Access, évitable via TLS ACME ou mode privé), CrowdSec (liste de blocage communautaire) et icônes Vaultwarden (désactivable). Tout le reste (Tailscale, S3/NFS, SMTP, GitHub, OVH API, TSA, SOC) est optionnel.',
        en: 'Default external services on public exposure: Cloudflare (DNS/TLS/WAF/Access, avoidable via ACME TLS or private mode), CrowdSec (community block list) and Vaultwarden site icons (can be disabled). Everything else (Tailscale, S3/NFS, SMTP, GitHub, OVH API, TSA, SOC) is optional.',
      },
    },
    {
      title: {
        fr: 'Site web swirlit.dev (demandes de contact et chat)',
        en: 'swirlit.dev website (contact inquiries & live chat)',
      },
      text: {
        fr: 'Hébergé sur l’infrastructure bare metal UE de Swirl, derrière Cloudflare (edge TLS/cache). Les formulaires et discussions sont enregistrés dans notre Odoo auto-hébergé (purge automatique sur le site après 90 jours) avec notifications e-mail via Resend.',
        en: 'Hosted on Swirl’s EU bare-metal infrastructure behind Cloudflare (edge TLS/cache). Inquiries and chats are stored in our self-hosted Odoo CRM (auto-purged from website intake storage after 90 days) with email notifications via Resend.',
      },
    },
  ] satisfies Card[],
  documents: [
    {
      title: {
        fr: 'Annexe contractuelle RGPD (art. 28) & questionnaires',
        en: 'GDPR Art. 28 contract annex & questionnaires',
      },
      text: {
        fr: 'La plateforme génère un projet d’annexe contractuelle, un dossier CAIQ v4 / SIG Lite / cyber-assurance pré-rempli à partir des contrôles et un kit SMSI. Disponibles sur demande lors de l’évaluation.',
        en: 'The platform generates a draft contract annex, pre-filled CAIQ v4 / SIG Lite / cyber-insurance questionnaires backed by control evidence, and an ISMS document kit. Available on request during evaluation.',
      },
    },
    {
      title: {
        fr: 'Conditions contractuelles publiques (CGV, SLA, DPA, AUP)',
        en: 'Public contractual texts (ToS, SLA, DPA, AUP)',
      },
      text: {
        fr: 'Les textes juridiques publics dédiés à l’offre commerciale (CGV, SLA, DPA type et politique d’usage acceptable) sont en cours de finalisation juridique et ne sont pas encore publiés en ligne.',
        en: 'Standalone public legal texts for the commercial offer (Terms of Service, SLA, standard DPA and Acceptable Use Policy) are awaiting legal review and are not yet published online.',
      },
    },
  ] satisfies Card[],
  faq: [
    {
      question: {
        fr: 'Comment signaler une vulnérabilité de sécurité ?',
        en: 'How do I report a security vulnerability?',
      },
      answer: {
        fr: 'Écrivez à contact@swirlit.dev (également publié dans /.well-known/security.txt conformément à la RFC 9116) en décrivant le composant concerné, les étapes de reproduction et l’impact constaté.',
        en: 'Write to contact@swirlit.dev (also published at /.well-known/security.txt per RFC 9116) with the affected component, reproduction steps and observed impact.',
      },
    },
    {
      question: {
        fr: 'Pouvons-nous obtenir les preuves d’audit et un questionnaire sécurité rempli ?',
        en: 'Can we request audit evidence and a completed security questionnaire?',
      },
      answer: {
        fr: 'Oui. Contactez-nous pour recevoir un exemple de rapport de conformité, la liste des services externes et les réponses aux questionnaires courants (CAIQ, SIG Lite, exigences NIS2/DORA).',
        en: 'Yes. Contact us to request a sample compliance report, the external-services inventory and completed answers for standard security questionnaires (CAIQ, SIG Lite, NIS2/DORA requirements).',
      },
    },
  ],
};
