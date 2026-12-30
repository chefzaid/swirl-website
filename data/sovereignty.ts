import type { Bilingual } from './portfolio.ts';

// Swirl Cloud sovereignty page, from the platform's external-services guide.
// Name every outside service the platform contacts and what it receives; the
// strict sovereignty mode and the exit runbook are roadmap until they ship.
type Card = { title: Bilingual; text: Bilingual };
const same = (text: string): Bilingual => ({ fr: text, en: text });

export const sovereignty = {
  title: {
    fr: 'Souveraineté de Swirl Cloud : où vont vos données',
    en: 'Swirl Cloud Sovereignty: Where Your Data Goes',
  },
  description: {
    fr: 'Où vivent vos données avec Swirl Cloud, chaque service externe contacté et ce qu’il reçoit, la télémétrie désactivée et la feuille de route souveraine.',
    en: 'Where your data lives with Swirl Cloud, every outside service it contacts and what each receives, telemetry switched off, and the sovereignty roadmap.',
  },
  heading: {
    fr: 'Vos données restent là où vous les placez.',
    en: 'Your data stays where you put it.',
  },
  accent: {
    fr: 'Chaque service externe est listé.',
    en: 'Every outside service is listed.',
  },
  lead: {
    fr: 'Swirl Cloud fonctionne sur les serveurs et chez l’hébergeur que vous choisissez, donc sous la juridiction que vous choisissez. La plateforme documente chaque service externe qu’elle contacte et ce qu’il reçoit, désactive la télémétrie des éditeurs et repose principalement sur des composants open source que vous pouvez exploiter vous-même.',
    en: 'Swirl Cloud runs on the servers and at the host you choose, and so under the jurisdiction you choose. The platform documents every outside service it contacts and what each receives, switches vendor telemetry off and is built mainly on open-source components you can operate yourself.',
  },
  tags: ['EU · RGPD · GDPR', 'Open source', 'Vault', 'Restic'],
  control: [
    {
      title: { fr: 'Vos serveurs', en: 'Your servers' },
      text: {
        fr: 'Loués chez l’hébergeur et dans le pays de votre choix, ou installés dans vos locaux (une offre opérée par Swirl dans l’UE est en préparation). Applications, bases de données et sauvegardes locales y restent.',
        en: 'Rented from the host and in the country you choose, or installed on your premises (a Swirl-operated EU option is on the roadmap). Applications, databases and local backups stay there.',
      },
    },
    {
      title: { fr: 'Vos clés', en: 'Your keys' },
      text: {
        fr: 'Vault conserve les secrets sur votre installation, et vos administrateurs exportent le kit de récupération. Les droits d’administration sont accordés pour une durée limitée et enregistrés.',
        en: 'Vault keeps the secrets on your installation, and your administrators export the recovery kit. Administrator rights are time-limited and recorded.',
      },
    },
    {
      title: { fr: 'Vos sauvegardes', en: 'Your backups' },
      text: {
        fr: 'Les sauvegardes sont faites sur vos serveurs ; la copie hors site, si vous la choisissez, est chiffrée avant l’envoi vers le stockage S3 ou NFS de votre choix.',
        en: 'Backups are made on your servers; the off-site copy, if you choose one, is encrypted before it is sent to the S3 or NFS storage you pick.',
      },
    },
    {
      title: {
        fr: 'Vos modèles et prompts IA',
        en: 'Your AI models and prompts',
      },
      text: {
        fr: 'Le moteur Ollama et la base vectorielle Qdrant s’exécutent dans votre cluster bare metal : prompts, code, contrats et embeddings ne quittent jamais vos serveurs.',
        en: 'The Ollama runtime and Qdrant vector store run inside your bare-metal cluster: prompts, source code, contracts and embeddings never leave your servers.',
      },
    },
    {
      title: { fr: 'Aucune télémétrie d’usage', en: 'No usage telemetry' },
      text: {
        fr: 'Les rapports d’usage et les vérifications de version de GitLab, Grafana, Kibana, SonarQube, Portainer, Longhorn, Traefik et Odoo sont désactivés.',
        en: 'Usage reports and version checks in GitLab, Grafana, Kibana, SonarQube, Portainer, Longhorn, Traefik and Odoo are switched off.',
      },
    },
  ] satisfies Card[],
  // Outside services contacted while installing or running, as listed in the
  // platform's external-services guide.
  services: [
    {
      name: same('Cloudflare'),
      provider: {
        fr: 'Cloudflare, Inc. (États-Unis)',
        en: 'Cloudflare, Inc. (United States)',
      },
      use: {
        fr: 'DNS public, TLS en périphérie, protection DDoS, accès aux outils d’administration',
        en: 'Public DNS, edge TLS, DDoS protection, sign-in gate for administration tools',
      },
      receives: {
        fr: 'La zone DNS, tout le trafic web public (déchiffré en périphérie) et les identités de connexion d’administration',
        en: 'The DNS zone, all public web traffic (decrypted at the edge) and administration sign-in identities',
      },
      optional: false,
      note: {
        fr: 'Protège les adresses publiques ; une installation privée s’en passe.',
        en: 'Protects public addresses; a private installation does without it.',
      },
    },
    {
      name: same('Tailscale'),
      provider: {
        fr: 'Tailscale Inc. (Canada)',
        en: 'Tailscale Inc. (Canada)',
      },
      use: {
        fr: 'Réseau privé entre serveurs, si vous le choisissez',
        en: 'Private network between servers, if you choose it',
      },
      receives: {
        fr: 'Les clés publiques, noms et adresses des serveurs ; le trafic reste chiffré de bout en bout',
        en: 'Server public keys, names and addresses; traffic stays end-to-end encrypted',
      },
      optional: true,
      note: {
        fr: 'Alternatives : OVHcloud vRack ou votre réseau local.',
        en: 'Alternatives: OVHcloud vRack or your local network.',
      },
    },
    {
      name: same('GitHub'),
      provider: {
        fr: 'GitHub, Inc., Microsoft (États-Unis)',
        en: 'GitHub, Inc., Microsoft (United States)',
      },
      use: {
        fr: 'Import et synchronisation de dépôts, et contrôle d’exposition externe via GitHub Actions, si vous les activez',
        en: 'Repository import and mirroring, and external exposure checks via GitHub Actions, if you enable them',
      },
      receives: {
        fr: 'Le contenu et l’historique des dépôts synchronisés ; pour le contrôle d’exposition, les adresses publiques et le nom de domaine',
        en: 'Content and history of mirrored repositories; for the exposure check, public addresses and domain name',
      },
      optional: true,
      note: {
        fr: 'Les dépôts peuvent rester uniquement dans votre GitLab et le contrôle d’exposition est désactivé par défaut.',
        en: 'Repositories can stay in your GitLab only and the exposure check stays inactive by default.',
      },
    },
    {
      name: same('OVHcloud API'),
      provider: { fr: 'OVH SAS (France)', en: 'OVH SAS (France)' },
      use: {
        fr: 'Rattachement automatique des nouveaux serveurs au vRack',
        en: 'Automatic vRack attachment of new servers',
      },
      receives: {
        fr: 'Les noms des serveurs et du vRack',
        en: 'Server and vRack names',
      },
      optional: true,
      note: {
        fr: 'Les serveurs peuvent être rattachés à la main.',
        en: 'Servers can be attached by hand.',
      },
    },
    {
      name: {
        fr: 'Stockage de sauvegarde S3 ou NFS',
        en: 'S3 or NFS backup storage',
      },
      provider: { fr: 'Choisi par vous', en: 'Chosen by you' },
      use: {
        fr: 'Copie hors site des archives de restauration et des volumes',
        en: 'Off-site copy of recovery archives and volumes',
      },
      receives: {
        fr: 'Archives, instantanés du serveur et sauvegardes des volumes, chiffrés avant l’envoi',
        en: 'Archives, server snapshots and volume backups, encrypted before upload',
      },
      optional: true,
      note: {
        fr: 'Ou une autre machine que vous contrôlez.',
        en: 'Or another machine you control.',
      },
    },
    {
      name: { fr: 'Relais de messagerie SMTP', en: 'SMTP mail relay' },
      provider: {
        fr: 'Fournisseur de relais choisi par vous',
        en: 'Mail relay provider chosen by you',
      },
      use: {
        fr: 'Messagerie de la plateforme : alertes, e-mails de compte, notifications GitLab et e-mails d’Odoo',
        en: 'Platform mail: alerts, account emails, GitLab notifications and Odoo mail',
      },
      receives: {
        fr: 'Le contenu des messages, leurs destinataires et l’identifiant du relais',
        en: 'Message content, recipients and the relay login',
      },
      optional: true,
      note: {
        fr: 'Peut rester désactivé ou pointer vers votre propre serveur de messagerie.',
        en: 'Can stay off or point to your own mail server.',
      },
    },
    {
      name: {
        fr: 'Autorité de certification ACME',
        en: 'ACME certificate authority',
      },
      provider: {
        fr: 'Let’s Encrypt (États-Unis) par défaut, ou toute autorité ACME UE choisie',
        en: 'Let’s Encrypt (United States) by default, or any chosen EU ACME CA',
      },
      use: {
        fr: 'Certificats TLS reconnus par les navigateurs lors d’une installation sans Cloudflare',
        en: 'Browser-trusted TLS certificates when installing without Cloudflare',
      },
      receives: {
        fr: 'Les noms d’hôtes de la plateforme, une clé de compte et une adresse de contact si renseignée (publiés dans Certificate Transparency)',
        en: 'Platform host names, an account key and an optional contact email (published in Certificate Transparency logs)',
      },
      optional: true,
      note: {
        fr: 'Uniquement si vous choisissez TLS_SOURCE=acme ; compatible avec une autorité ACME européenne.',
        en: 'Only used with TLS_SOURCE=acme; supports a European ACME authority.',
      },
    },
    {
      name: {
        fr: 'Horodatage qualifié (RFC 3161) et transfert SOC',
        en: 'RFC 3161 time-stamping & SOC syslog',
      },
      provider: {
        fr: 'Prestataire d’horodatage ou SOC choisi par vous',
        en: 'Time-stamping authority or SOC chosen by you',
      },
      use: {
        fr: 'Preuve externe d’existence des dossiers d’audit (TSA) et transfert chiffré des événements de sécurité (SOC)',
        en: 'External timestamp proof for audit packs (TSA) and TLS syslog forwarding of security events (SOC)',
      },
      receives: {
        fr: 'Empreintes SHA-256 uniquement pour la TSA ; journaux d’identité, d’API et de détection pour le SOC',
        en: 'SHA-256 digests only for the TSA; identity, API and detection events for the SOC',
      },
      optional: true,
      note: {
        fr: 'Désactivés par défaut tant qu’aucune adresse n’est renseignée.',
        en: 'Off by default unless an endpoint is configured.',
      },
    },
    {
      name: same('Cloudflare Workers'),
      provider: {
        fr: 'Cloudflare, Inc. (États-Unis)',
        en: 'Cloudflare, Inc. (United States)',
      },
      use: {
        fr: 'Veille de panne : sonde les adresses publiques depuis l’extérieur',
        en: 'Outage watch: probes the public addresses from outside',
      },
      receives: {
        fr: 'La liste des adresses publiques, l’identifiant du relais et les e-mails de panne',
        en: 'The public address list, the relay login and the outage emails',
      },
      optional: true,
      note: {
        fr: 'Il suffit de ne pas la déployer.',
        en: 'Simply leave it undeployed.',
      },
    },
    {
      name: same('CrowdSec'),
      provider: { fr: 'CrowdSec SAS (France)', en: 'CrowdSec SAS (France)' },
      use: {
        fr: 'Liste de blocage communautaire sur les serveurs exposés',
        en: 'Community block list on internet-exposed servers',
      },
      receives: {
        fr: 'Les adresses qui ont attaqué le serveur et les scénarios détectés',
        en: 'Addresses that attacked the server and the matching scenarios',
      },
      optional: false,
      note: {
        fr: 'Actif par défaut, en échange de la liste de blocage.',
        en: 'Active by default, in exchange for the block list.',
      },
    },
    {
      name: {
        fr: 'Icônes des sites enregistrés (Vaultwarden)',
        en: 'Saved-login site icons (Vaultwarden)',
      },
      provider: {
        fr: 'Le propriétaire de chaque site enregistré',
        en: 'Each saved website’s owner',
      },
      use: {
        fr: 'Affichage des icônes de site dans le gestionnaire de mots de passe',
        en: 'Displays website icons inside the password manager',
      },
      optional: false,
      receives: {
        fr: 'La requête d’icône depuis le serveur, qui révèle qu’un identifiant est enregistré pour ce domaine',
        en: 'An icon fetch from the server, revealing that a login is stored for that domain',
      },
      note: {
        fr: 'Actif par défaut dans Vaultwarden ; se désactive avec DISABLE_ICON_DOWNLOAD=true.',
        en: 'On by default in Vaultwarden; disabled by setting DISABLE_ICON_DOWNLOAD=true.',
      },
    },
  ],
  downloads: {
    fr: 'Les images, paquets et chartes Helm proviennent de sources publiques (Docker Hub, Quay, GitHub, Google, AWS, Elastic, Fluent Bit, Kubernetes, les dépôts Helm des projets, Ubuntu, CrowdSec, les signatures ClamAV et, uniquement si le téléchargement de modèles Ollama est explicitement activé, registry.ollama.ai), qui ne voient que l’adresse qui télécharge et ce qui est téléchargé ; rdap.org vérifie le nom de domaine à l’installation. Chaque image est figée par son empreinte.',
    en: 'Images, packages and Helm charts come from public sources (Docker Hub, Quay, GitHub, Google, AWS, Elastic, Fluent Bit, Kubernetes, the projects’ Helm repositories, Ubuntu, CrowdSec, ClamAV signatures and, only when Ollama model pulls are explicitly enabled, registry.ollama.ai), which only see the downloading address and what is downloaded; rdap.org checks the domain name during installation. Every image is pinned by its digest.',
  },
  roadmap: [
    {
      fr: 'Un mode souverain strict qui refuse toute dépendance hors UE ou non auto-hébergée et signale chaque appel externe restant.',
      en: 'A strict sovereignty mode that refuses any non-EU or non-self-hosted dependency and reports every remaining external call.',
    },
    {
      fr: 'Un réseau privé auto-hébergé (Headscale, NetBird ou WireGuard) à la place de Tailscale.',
      en: 'A self-hosted private network (Headscale, NetBird or WireGuard) in place of Tailscale.',
    },
    {
      fr: 'L’installation hors ligne depuis une archive signée, sans téléchargement depuis les registres publics.',
      en: 'Offline installation from a signed bundle, with no downloads from public registries.',
    },
    {
      fr: 'Un export complet en une commande et un exercice de sortie annuel.',
      en: 'A one-command export and a yearly exit drill.',
    },
  ] satisfies Bilingual[],
  exit: {
    fr: 'Votre code est dans Git, vos images dans un registre OCI, vos bases se sauvegardent aux formats standard de PostgreSQL et de MongoDB, et vos déploiements sont des manifestes Kubernetes dans Git. Rien de tout cela ne dépend d’un format propre à Swirl.',
    en: 'Your code is in Git, your images in an OCI registry, your databases dump to standard PostgreSQL and MongoDB formats, and your deployments are Kubernetes manifests in Git. None of it depends on a Swirl-specific format.',
  },
  faq: [
    {
      question: {
        fr: 'Des données quittent-elles nos serveurs ?',
        en: 'Does any data leave our servers?',
      },
      answer: {
        fr: 'Seulement vers les services listés sur cette page, pour l’usage indiqué. Les données des applications, les secrets et les sauvegardes restent sur votre installation, sauf la copie hors site que vous choisissez, chiffrée avant l’envoi.',
        en: 'Only to the services listed on this page, for the purpose shown. Application data, secrets and backups stay on your installation, except the off-site copy you choose, which is encrypted before upload.',
      },
    },
    {
      question: {
        fr: 'Swirl peut-il exploiter la plateforme pour nous ?',
        en: 'Can Swirl operate the platform for us?',
      },
      answer: {
        fr: 'Aujourd’hui, Swirl Cloud s’installe sur les serveurs que vous choisissez — loués chez un hébergeur européen ou dans vos locaux — et Swirl peut vous accompagner à l’installation. Une offre opérée par Swirl sur des serveurs hébergés dans l’UE est sur la feuille de route.',
        en: 'Today, Swirl Cloud installs on servers you choose — rented from a European host or on your premises — and Swirl can install it with you. A managed option operated by Swirl on EU servers is on the roadmap.',
      },
    },
  ],
};
