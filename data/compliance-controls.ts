import type { Bilingual } from './portfolio.ts';
import type { Framework } from './compliance-frameworks.ts';

// Swirl Cloud's control catalog (compliance-controls.yaml in the platform
// repository), grouped by theme. Each control states what it checks, not that
// it passes; keep titles, mappings and the automated flag aligned with it.
export interface Control {
  title: Bilingual;
  objective: Bilingual;
  refs: Partial<Record<Framework, string[]>>;
  // Evaluated continuously from telemetry; otherwise proven by documents.
  automated: boolean;
}

const control = (
  fr: [string, string],
  en: [string, string],
  refs: Control['refs'],
  automated = true,
): Control => ({
  title: { fr: fr[0], en: en[0] },
  objective: { fr: fr[1], en: en[1] },
  refs,
  automated,
});

export const controlGroups: { theme: Bilingual; controls: Control[] }[] = [
  {
    theme: { fr: 'Identité et accès', en: 'Identity and access' },
    controls: [
      control(
        [
          'Identité centrale et authentification SSO',
          'Les personnes se connectent aux services par un seul fournisseur d’identité, qui applique les règles de mot de passe et de protection contre la force brute ; les comptes locaux ne servent qu’en secours.',
        ],
        [
          'Central identity and single sign-on',
          'People sign in to platform services through one identity provider that enforces password and brute-force policy; local accounts exist only for break-glass access.',
        ],
        {
          nis2: ['21(2)(i)'],
          iso27001: ['A.5.15', 'A.5.16', 'A.5.17', 'A.8.5'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(b)'],
          soc2: ['CC6.1', 'CC6.2'],
          hds: ['EXI11', 'EXI12'],
          bsi_c5: ['IDM-01', 'IDM-05', 'IDM-06'],
          bsi_grundschutz: ['ORP.4.A1', 'ORP.4.A8', 'ORP.4.A9'],
        },
      ),
      control(
        [
          'Double authentification des administrateurs',
          'Les administrateurs se connectent via l’authentification unique et Cloudflare Access ; un second facteur est proposé, et son usage est suivi dans les rapports.',
        ],
        [
          'Multi-factor authentication for administrators',
          'Administrators sign in through single sign-on and Cloudflare Access; a second factor is offered, and who uses one is reported.',
        ],
        {
          nis2: ['21(2)(j)'],
          iso27001: ['A.8.2', 'A.8.5'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(b)'],
          soc2: ['CC6.1'],
          hds: ['EXI11'],
          bsi_c5: ['IDM-07', 'IDM-09'],
          bsi_grundschutz: ['ORP.4.A13', 'ORP.4.A22'],
        },
        false,
      ),
      control(
        [
          'Revue périodique des accès',
          'Les responsables confirment ou retirent régulièrement les rôles de chaque personne, comptes locaux compris.',
        ],
        [
          'Periodic access review',
          'Owners periodically confirm or revoke every person’s roles, including local accounts outside single sign-on.',
        ],
        {
          nis2: ['21(2)(i)'],
          iso27001: ['A.5.18', 'A.8.2'],
          dora: ['Art. 9'],
          soc2: ['CC6.2', 'CC6.3'],
          hds: ['EXI11', 'EXI13'],
          bsi_c5: ['IDM-03', 'IDM-08'],
          bsi_grundschutz: ['ORP.4.A4', 'ORP.4.A7'],
        },
        false,
      ),
      control(
        [
          'Gestion des secrets',
          'Les identifiants sont conservés dans Vault, transmis aux applications par External Secrets, jamais stockés dans Git, et renouvelés avant leur limite d’âge.',
        ],
        [
          'Secrets management',
          'Credentials live in Vault, are delivered to workloads by External Secrets, are never stored in Git, and are rotated before they age past the limit.',
        ],
        {
          nis2: ['21(2)(h)'],
          iso27001: ['A.5.17', 'A.8.24'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(a)'],
          cis: ['Kubernetes 5.4.2'],
          soc2: ['CC6.1', 'C1.1'],
          hds: ['EXI14'],
          bsi_c5: ['CRY-03', 'CRY-04'],
          bsi_grundschutz: ['CON.1.A1', 'CON.1.A4', 'SYS.1.6.A14'],
        },
      ),
    ],
  },
  {
    theme: { fr: 'Détection et réponse', en: 'Detection and response' },
    controls: [
      control(
        [
          'Journalisation de sécurité',
          'Les événements de l’API Kubernetes, du coffre de secrets et de l’identité sont enregistrés de façon centrale, avec une durée de conservation définie.',
        ],
        [
          'Security audit logging',
          'Kubernetes API, secret-store and identity events are recorded centrally with defined retention.',
        ],
        {
          nis2: ['21(2)(b)'],
          iso27001: ['A.8.15', 'A.5.28'],
          dora: ['Art. 10'],
          gdpr: ['Art. 32(1)(b)'],
          cis: ['Kubernetes 3.2.1', 'Kubernetes 3.2.2'],
          soc2: ['CC7.2', 'CC7.3'],
          hds: ['EXI15'],
          bsi_c5: ['OPS-10', 'OPS-11', 'OPS-12'],
          bsi_grundschutz: ['OPS.1.1.5.A1', 'OPS.1.1.5.A3', 'OPS.1.1.5.A4'],
        },
      ),
      control(
        [
          'Supervision et alertes de sécurité',
          'La collecte des métriques et le routage Alertmanager fonctionnent en continu ; une fois le destinataire d’alerte configuré par l’exploitant, les problèmes détectés sont transmis.',
        ],
        [
          'Security monitoring and alerting',
          'Metrics collection and Alertmanager routing run continuously; once the operator configures an alert receiver, detected problems are delivered.',
        ],
        {
          nis2: ['21(2)(b)'],
          iso27001: ['A.8.16'],
          dora: ['Art. 10'],
          gdpr: ['Art. 32(1)(b)'],
          soc2: ['CC7.2', 'CC7.3'],
          hds: ['EXI15', 'EXI21'],
          bsi_c5: ['OPS-10', 'OPS-13', 'SIM-02'],
          bsi_grundschutz: ['DER.1.A1', 'DER.1.A4', 'DER.1.A8'],
        },
      ),
      control(
        [
          'Prévention des intrusions',
          'Fail2ban et CrowdSec bloquent la force brute et les sources malveillantes connues sur chaque serveur exposé à Internet.',
        ],
        [
          'Host intrusion prevention',
          'Fail2ban and CrowdSec block brute-force and known-bad sources on every internet-facing host.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.16', 'A.8.20'],
          dora: ['Art. 10'],
          gdpr: ['Art. 32(1)(b)'],
          soc2: ['CC6.6', 'CC7.2'],
          hds: ['EXI15'],
          bsi_c5: ['COS-04', 'OPS-02'],
          bsi_grundschutz: ['DER.1.A6', 'NET.3.2.A21'],
        },
      ),
      control(
        [
          'Intégrité des fichiers et logiciels malveillants',
          'AIDE et rkhunter vérifient au moins chaque semaine que les fichiers des serveurs n’ont pas changé de façon inattendue et qu’aucun rootkit n’est présent.',
        ],
        [
          'File integrity and malware checks',
          'AIDE and rkhunter check host files for unexpected changes and rootkits at least weekly.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.7', 'A.8.16'],
          dora: ['Art. 10'],
          cis: ['Ubuntu: filesystem integrity checking'],
          soc2: ['CC6.8', 'CC7.2'],
          hds: ['EXI15', 'EXI19'],
          bsi_c5: ['OPS-01', 'OPS-02'],
          bsi_grundschutz: ['OPS.1.1.4.A1', 'SYS.1.3.A16'],
        },
      ),
      control(
        [
          'Gestion et notification des incidents',
          'Les incidents de sécurité sont détectés, traités, enregistrés et notifiés dans les délais réglementaires.',
        ],
        [
          'Incident handling and notification',
          'Security incidents are detected, handled, recorded and notified within regulatory deadlines.',
        ],
        {
          nis2: ['21(2)(b)', '23'],
          iso27001: ['A.5.24', 'A.5.25', 'A.5.26', 'A.5.27'],
          dora: ['Art. 17', 'Art. 19'],
          gdpr: ['Art. 33'],
          soc2: ['CC7.4', 'CC7.5'],
          hds: ['EXI21'],
          bsi_c5: ['SIM-01', 'SIM-03', 'SIM-04'],
          bsi_grundschutz: ['DER.2.1.A1', 'DER.2.1.A4', 'DER.2.1.A8'],
        },
        false,
      ),
    ],
  },
  {
    theme: {
      fr: 'Durcissement et vulnérabilités',
      en: 'Hardening and vulnerabilities',
    },
    controls: [
      control(
        [
          'Pare-feu des serveurs, refus par défaut',
          'Chaque serveur rejette le trafic entrant non sollicité, sauf les ports d’administration, d’entrée et de cluster documentés.',
        ],
        [
          'Default-deny host firewall',
          'Each host drops unsolicited inbound traffic except documented management, ingress and cluster ports.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.20', 'A.8.22'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(b)'],
          cis: ['Ubuntu: host-based firewall'],
          soc2: ['CC6.6'],
          hds: ['EXI11', 'EXI14'],
          bsi_c5: ['COS-01', 'COS-03'],
          bsi_grundschutz: ['NET.3.2.A1', 'NET.3.2.A2', 'SYS.1.3.A13'],
        },
      ),
      control(
        [
          'Segmentation réseau entre applications',
          'Chaque espace de noms applicatif restreint son trafic par des NetworkPolicies.',
        ],
        [
          'Network segmentation between workloads',
          'Every workload namespace restricts traffic with NetworkPolicies.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.22'],
          dora: ['Art. 9'],
          cis: ['Kubernetes 5.3.2'],
          soc2: ['CC6.6', 'CC6.7'],
          hds: ['EXI11', 'EXI14'],
          bsi_c5: ['COS-02', 'COS-03'],
          bsi_grundschutz: ['NET.1.1.A3', 'NET.1.1.A9', 'SYS.1.6.A15'],
        },
      ),
      control(
        [
          'Isolation des charges (Pod Security Standards)',
          'Les charges respectent le profil Baseline des Pod Security Standards de Kubernetes.',
        ],
        [
          'Workload isolation (Pod Security Standards)',
          'Workloads meet the Kubernetes Pod Security Standards Baseline profile.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.9'],
          dora: ['Art. 9'],
          cis: ['Kubernetes 5.2'],
          soc2: ['CC6.1', 'CC6.6'],
          hds: ['EXI11'],
          bsi_c5: ['OPS-03', 'OPS-04', 'DEV-03'],
          bsi_grundschutz: ['SYS.1.6.A5', 'SYS.1.6.A10', 'SYS.1.6.A12'],
        },
      ),
      control(
        [
          'Benchmark de configuration Kubernetes',
          'La configuration du cluster est évaluée en continu face au CIS Kubernetes Benchmark.',
        ],
        [
          'Kubernetes configuration benchmark',
          'The cluster configuration is assessed continuously against the CIS Kubernetes Benchmark.',
        ],
        {
          nis2: ['21(2)(f)'],
          iso27001: ['A.8.9'],
          dora: ['Art. 9'],
          cis: ['Kubernetes benchmark'],
          soc2: ['CC7.1'],
          hds: ['EXI19'],
          bsi_c5: ['OPS-03', 'OPS-04'],
          bsi_grundschutz: ['SYS.1.6.A1', 'SYS.1.6.A9'],
        },
      ),
      control(
        [
          'Audit de durcissement des serveurs',
          'Les serveurs sont audités chaque mois avec Lynis et restent au niveau de durcissement accepté ou au-dessus.',
        ],
        [
          'Host hardening audit',
          'Hosts are audited monthly with Lynis and stay at or above the accepted hardening level.',
        ],
        {
          nis2: ['21(2)(f)'],
          iso27001: ['A.8.9'],
          gdpr: ['Art. 32(1)(d)'],
          cis: ['Ubuntu: benchmark audit'],
          soc2: ['CC6.6', 'CC7.1'],
          hds: ['EXI19'],
          bsi_c5: ['OPS-03', 'OPS-04'],
          bsi_grundschutz: ['SYS.1.1.A6', 'SYS.1.3.A1', 'SYS.1.3.A5'],
        },
      ),
      control(
        [
          'Mises à jour de sécurité',
          'Les serveurs installent automatiquement les mises à jour de sécurité, et un redémarrage attendu depuis plus d’une semaine déclenche une alerte.',
        ],
        [
          'Security updates',
          'Hosts install security updates automatically, and a restart an update needs raises an alert once it has waited a week.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.8', 'A.8.19'],
          dora: ['Art. 9'],
          cis: ['Ubuntu: software updates'],
          soc2: ['CC7.1', 'CC8.1'],
          hds: ['EXI19'],
          bsi_c5: ['OPS-18', 'OPS-19'],
          bsi_grundschutz: ['OPS.1.1.3.A1', 'OPS.1.1.3.A4', 'OPS.1.1.3.A6'],
        },
      ),
      control(
        [
          'Gestion des vulnérabilités',
          'Les images en fonctionnement sont analysées en continu et chaque nouvelle vulnérabilité critique est triée.',
        ],
        [
          'Vulnerability management',
          'Running images are scanned continuously and new critical vulnerabilities are triaged.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.8'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(d)'],
          soc2: ['CC7.1'],
          hds: ['EXI19'],
          bsi_c5: ['OPS-18', 'OPS-20', 'DEV-06'],
          bsi_grundschutz: ['OPS.1.1.3.A2', 'DER.3.1.A1'],
        },
      ),
      control(
        [
          'Chiffrement en transit',
          'Les adresses publiques utilisent des certificats TLS valides, renouvelés avant leur expiration.',
        ],
        [
          'Encryption in transit',
          'Public endpoints use valid TLS certificates that are renewed before expiry.',
        ],
        {
          nis2: ['21(2)(h)'],
          iso27001: ['A.8.24'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(a)'],
          soc2: ['CC6.7'],
          hds: ['EXI14'],
          bsi_c5: ['CRY-01', 'CRY-02'],
          bsi_grundschutz: ['CON.1.A2', 'NET.1.1.A14'],
        },
      ),
    ],
  },
  {
    theme: {
      fr: 'Continuité et exploitation',
      en: 'Continuity and operations',
    },
    controls: [
      control(
        [
          'Sauvegardes',
          'Les archives de restauration et les volumes persistants sont sauvegardés chaque jour et relus chaque semaine, avec copie hors site chiffrée optionnelle vers le stockage S3 ou NFS choisi.',
        ],
        [
          'Backups',
          'Platform recovery archives and persistent volumes are backed up daily and read back weekly, with optional encrypted off-site copies to the chosen S3 or NFS target.',
        ],
        {
          nis2: ['21(2)(c)'],
          iso27001: ['A.8.13'],
          dora: ['Art. 12'],
          gdpr: ['Art. 32(1)(c)'],
          soc2: ['A1.2'],
          hds: ['EXI16'],
          bsi_c5: ['OPS-06', 'OPS-07', 'OPS-08'],
          bsi_grundschutz: ['CON.3.A1', 'CON.3.A4', 'CON.3.A5'],
        },
      ),
      control(
        [
          'Reprise et continuité d’activité',
          'L’organisation peut restaurer la plateforme et ses données dans les objectifs de reprise convenus.',
        ],
        [
          'Recovery and business continuity',
          'The organization can restore the platform and its data within agreed recovery objectives.',
        ],
        {
          nis2: ['21(2)(c)'],
          iso27001: ['A.5.29', 'A.5.30'],
          dora: ['Art. 11', 'Art. 12'],
          gdpr: ['Art. 32(1)(c)'],
          soc2: ['A1.2', 'A1.3'],
          hds: ['EXI16'],
          bsi_c5: ['BCM-01', 'BCM-02', 'BCM-04'],
          bsi_grundschutz: ['DER.4.A1', 'DER.4.A3', 'CON.3.A8'],
        },
        false,
      ),
      control(
        [
          'Objectifs de disponibilité',
          'Chaque adresse publique est sondée en continu face à un objectif de 99,5 %, et une consommation rapide ou durable du budget d’erreur déclenche une alerte.',
        ],
        [
          'Service availability objectives',
          'Every public endpoint is probed continuously against a 99.5% availability objective, and fast or sustained budget burn fires an alert.',
        ],
        {
          nis2: ['21(2)(c)'],
          iso27001: ['A.8.14', 'A.8.16'],
          dora: ['Art. 9', 'Art. 11'],
          gdpr: ['Art. 32(1)(b)'],
          soc2: ['A1.1', 'A1.2'],
          hds: ['EXI16'],
          bsi_c5: ['BCM-03', 'OPS-05'],
          bsi_grundschutz: ['OPS.1.1.2.A4', 'DER.4.A4'],
        },
      ),
      control(
        [
          'Gestion des changements',
          'Les changements de la plateforme et des applications sont appliqués depuis des révisions Git, sans dérive de l’état réel.',
        ],
        [
          'Change and configuration management',
          'Platform and application changes are applied from Git revisions and live state does not drift.',
        ],
        {
          nis2: ['21(2)(e)'],
          iso27001: ['A.8.9', 'A.8.32'],
          dora: ['Art. 9'],
          soc2: ['CC8.1'],
          hds: ['EXI19'],
          bsi_c5: ['DEV-01', 'DEV-02', 'DEV-04'],
          bsi_grundschutz: ['OPS.1.1.3.A5', 'OPS.1.1.3.A9', 'CON.10.A1'],
        },
      ),
      control(
        [
          'Gestion de la capacité',
          'La marge de stockage et de calcul est surveillée pour qu’aucun service ne tombe faute de ressources.',
        ],
        [
          'Capacity management',
          'Storage and compute headroom is monitored so services are not lost to exhaustion.',
        ],
        {
          iso27001: ['A.8.6'],
          dora: ['Art. 9'],
          gdpr: ['Art. 32(1)(b)'],
          soc2: ['A1.1'],
          hds: ['EXI16'],
          bsi_c5: ['OPS-05'],
          bsi_grundschutz: ['OPS.1.1.2.A2', 'SYS.1.1.A10'],
        },
      ),
    ],
  },
  {
    theme: { fr: 'Gouvernance', en: 'Governance' },
    controls: [
      control(
        [
          'Gestion des risques et politique de sécurité',
          'Les risques de sécurité de l’information sont évalués et traités dans le cadre d’une politique approuvée.',
        ],
        [
          'Risk management and security policy',
          'Information security risks are assessed and treated under an approved policy.',
        ],
        {
          nis2: ['21(2)(a)'],
          iso27001: ['A.5.1'],
          dora: ['Art. 6'],
          gdpr: ['Art. 32(2)'],
          soc2: ['CC3.1', 'CC3.2'],
          hds: ['EXI1', 'EXI4'],
          bsi_c5: ['OIS-01', 'OIS-02', 'OIS-07'],
          bsi_grundschutz: ['ISMS.1.A1', 'ISMS.1.A3', 'ISMS.1.A11'],
        },
        false,
      ),
      control(
        [
          'Registre des traitements',
          'Chaque traitement de données personnelles est inscrit avec ses finalités, ses données, ses destinataires, son stockage et sa durée de conservation.',
        ],
        [
          'Records of processing activities',
          'Every processing of personal data is recorded with its purposes, data, recipients, storage and retention.',
        ],
        {
          nis2: ['21(2)(i)'],
          iso27001: ['A.5.34'],
          gdpr: ['Art. 30'],
          soc2: ['C1.1', 'P1.1'],
          hds: ['EXI26'],
          bsi_c5: ['COM-01', 'COM-02', 'INQ-01'],
          bsi_grundschutz: ['CON.2.A1', 'CON.2.A4'],
        },
        false,
      ),
      control(
        [
          'Sécurité des fournisseurs et de la chaîne d’approvisionnement',
          'Les services externes et les fournisseurs de logiciels sont inventoriés, évalués et couverts par des accords.',
        ],
        [
          'Supplier and supply-chain security',
          'External services and software suppliers are inventoried, assessed and covered by agreements.',
        ],
        {
          nis2: ['21(2)(d)'],
          iso27001: ['A.5.19', 'A.5.20', 'A.5.21', 'A.5.22'],
          dora: ['Art. 28'],
          gdpr: ['Art. 28'],
          soc2: ['CC9.2'],
          hds: ['EXI24', 'EXI26'],
          bsi_c5: ['SSO-01', 'SSO-02', 'SSO-03'],
          bsi_grundschutz: ['OPS.2.3.A1', 'OPS.3.1.A1', 'OPS.3.2.A1'],
        },
        false,
      ),
      control(
        [
          'Sensibilisation et sécurité du personnel',
          'Le personnel est formé, et les arrivées, mobilités et départs reçoivent et perdent leurs accès à temps.',
        ],
        [
          'Security awareness and personnel security',
          'Staff are trained, and joiners, movers and leavers receive and lose access on time.',
        ],
        {
          nis2: ['21(2)(g)', '21(2)(i)'],
          iso27001: ['A.6.1', 'A.6.3', 'A.6.5'],
          soc2: ['CC1.4'],
          hds: ['EXI7'],
          bsi_c5: ['HR-01', 'HR-03', 'HR-04'],
          bsi_grundschutz: ['ORP.2.A1', 'ORP.3.A1', 'ORP.3.A4'],
        },
        false,
      ),
      control(
        [
          'Évaluation de l’efficacité',
          'Les mesures de sécurité sont testées et revues régulièrement, et leurs constats sont suivis jusqu’à leur clôture.',
        ],
        [
          'Effectiveness assessment',
          'Security measures are tested and reviewed regularly, and findings are tracked to closure.',
        ],
        {
          nis2: ['21(2)(f)'],
          iso27001: ['A.5.35', 'A.5.36'],
          dora: ['Art. 24', 'Art. 25'],
          gdpr: ['Art. 32(1)(d)'],
          soc2: ['CC4.1', 'CC4.2'],
          hds: ['EXI29'],
          bsi_c5: ['OIS-05', 'COM-03'],
          bsi_grundschutz: ['ISMS.1.A12', 'DER.3.1.A4'],
        },
        false,
      ),
    ],
  },
];
