import type { Bilingual } from './portfolio.ts';

// Swirl Cloud Sovereign Open-Source AI page. State strictly as available what
// swirl-cloud/docs/features.md records as built & running live, and label every
// upcoming capability transparently as roadmap.
type Card = { title: Bilingual; text: Bilingual };

export const sovereignAi = {
  title: {
    fr: 'IA souveraine Swirl Cloud : LLM open source sans coût au jeton',
    en: 'Swirl Cloud Sovereign AI: Self-Hosted LLMs Without Token Bills',
  },
  description: {
    fr: 'Hébergez Mistral, Qwen, Llama et DeepSeek sur vos serveurs bare metal UE avec Ollama et Qdrant : coût fixe, usage illimité et souveraineté totale.',
    en: 'Self-host Mistral, Qwen, Llama and DeepSeek on your EU bare-metal servers with Ollama and Qdrant: fixed server cost, unlimited usage and full sovereignty.',
  },
  heading: {
    fr: 'Votre IA open source souveraine,',
    en: 'Your sovereign open-source AI,',
  },
  accent: {
    fr: 'sans facturation au jeton.',
    en: 'with zero per-token API bills.',
  },
  lead: {
    fr: 'Swirl Cloud exécute des modèles open-weight (Mistral, Qwen, Llama, DeepSeek, Gemma et embeddings locaux) sur vos propres serveurs bare metal européens via Ollama et Qdrant. Au lieu de payer chaque appel API et chaque jeton, vos équipes paient le coût mensuel fixe du serveur — sans anxiété du jeton, sans limite de débit externe et sans aucune donnée envoyée hors de votre cluster.',
    en: 'Swirl Cloud runs open-weight models (Mistral, Qwen, Llama, DeepSeek, Gemma and local embeddings) directly on your own European bare-metal servers with Ollama and Qdrant. Instead of paying for every API call and every token, your teams pay a predictable fixed server cost — with zero token anxiety, zero vendor rate limits and zero data leaving your cluster.',
  },
  tags: [
    'Ollama',
    'RAG Workbench · Qdrant',
    'Mistral · Qwen · Llama · DeepSeek',
    'EU AI Act Art. 50',
  ],
  benefitsIntro: {
    fr: 'Passer d’une API commerciale facturée au jeton à des modèles auto-hébergés supprime à la fois les factures imprévisibles et la fuite de données sensibles.',
    en: 'Moving from commercial pay-per-token APIs to self-hosted open-weight models removes both unpredictable bills and sensitive data exposure.',
  },
  benefits: [
    {
      title: {
        fr: 'Usage illimité à coût serveur fixe',
        en: 'Unlimited usage at fixed server cost',
      },
      text: {
        fr: 'Assistants de chat, copilotes IDE, analyse de documents, recherche RAG et boucles d’agents autonomes tournent sans compteur de jetons, sans quota externe ni hausse tarifaire surprise.',
        en: 'Chat assistants, IDE copilots, document analysis, private RAG search and high-volume AI agent loops run with no per-token meter, no vendor rate limits and no surprise API price hikes.',
      },
    },
    {
      title: {
        fr: '100 % dans votre cluster bare metal UE',
        en: '100% inside your EU bare-metal cluster',
      },
      text: {
        fr: 'Chaque prompt, dépôt de code, contrat client, dossier financier, RH ou santé et chaque vecteur d’indexation reste sur vos serveurs — zéro exposition au CLOUD Act américain et zéro entraînement tiers.',
        en: 'Every prompt, proprietary repository, client contract, financial, HR or health document and vector embedding stays on your servers — zero US CLOUD Act exposure and zero third-party training risk.',
      },
    },
    {
      title: {
        fr: 'Modèles maîtrisés et fonctionnement hors ligne',
        en: 'Pinned models and air-gapped operation',
      },
      text: {
        fr: 'Aucune dépréciation silencieuse de modèle : vous figez les poids open-weight validés. Une fois les poids copiés dans votre cluster, l’inférence fonctionne sans aucun trafic Internet sortant.',
        en: 'No silent model deprecation: you pin the exact open-weight checkpoints you validated. Once weights are stored locally, inference runs with zero outbound internet traffic.',
      },
    },
    {
      title: {
        fr: 'Aligné EU AI Act, RGPD, NIS2, DORA et HDS',
        en: 'Aligned with EU AI Act, GDPR, NIS2, DORA & HDS',
      },
      text: {
        fr: 'La passerelle ajoute les en-têtes de transparence EU AI Act article 50, isole les index RAG par projet et s’intègre au catalogue de contrôles conformité évalués en continu.',
        en: 'The gateway adds EU AI Act Article 50 transparency headers, isolates RAG indexes by project with source ACLs and plugs into the continuously evaluated compliance control catalog.',
      },
    },
  ] satisfies Card[],
  availableIntro: {
    fr: 'Nous distinguons strictement ce qui tourne aujourd’hui dans Swirl Cloud de ce qui est encore en préparation.',
    en: 'We strictly separate what ships and runs live in Swirl Cloud today from what is still being wired on the roadmap.',
  },
  available: [
    {
      title: {
        fr: 'Moteur d’inférence Ollama intégré au cluster',
        en: 'In-cluster Ollama inference runtime',
      },
      text: {
        fr: 'Exécute localement les modèles open-weight (Qwen, Mistral, Llama, DeepSeek, Gemma et embeddings) avec zéro trafic sortant vers des API tierces.',
        en: 'Runs open-weight models locally (Qwen, Mistral, Llama, DeepSeek, Gemma and embeddings) with zero external egress to third-party APIs.',
      },
    },
    {
      title: {
        fr: 'Passerelle compatible OpenAI (/v1/ai/openai/chat/completions)',
        en: 'OpenAI-compatible gateway (/v1/ai/openai/chat/completions)',
      },
      text: {
        fr: 'Point d’entrée standard pour vos applications et scripts, avec suivi des coûts en euros par projet et en-têtes de transparence EU AI Act article 50.',
        en: 'Drop-in API endpoint for your applications and scripts, with per-project EUR cost metering and EU AI Act Article 50 transparency headers.',
      },
    },
    {
      title: {
        fr: 'Espace RAG Workbench et base vectorielle Qdrant',
        en: 'RAG Workbench & standalone Qdrant vector DB',
      },
      text: {
        fr: 'Indexation et recherche sémantique cloisonnées par projet dans la Console Cloud (stockage compatible pgvector avec contrôle d’accès aux sources), complétées par une base vectorielle Qdrant autonome pour vos applications.',
        en: 'Project-scoped document indexing and semantic retrieval inside the Cloud Console (pgvector-compatible relational store with source ACLs), paired with a standalone Qdrant vector database for your applications.',
      },
    },
    {
      title: {
        fr: 'Gouvernance et contrôles EU AI Act article 50',
        en: 'EU AI Act Article 50 policy controls',
      },
      text: {
        fr: 'Traçabilité des appels, en-têtes réglementaires et intégration dans les preuves techniques de votre installation.',
        en: 'Call auditability, regulatory transparency headers and integration into your installation’s technical evidence.',
      },
    },
  ] satisfies Card[],
  roadmapIntro: {
    fr: 'En cours d’intégration en direct sur la plateforme :',
    en: 'Currently being wired live on the platform:',
  },
  roadmap: [
    {
      fr: 'Interface de chat d’entreprise Open WebUI clé en main connectée à Keycloak SSO.',
      en: 'Turnkey Open WebUI company chat interface wired to Keycloak SSO.',
    },
    {
      fr: 'Point d’accès externe authentifié (ai.<domaine>) pour connecter directement vos IDE et postes développeurs.',
      en: 'Authenticated external and IDE Ollama / OpenAI endpoint (ai.<domain>) for developer workstations.',
    },
    {
      fr: 'Bibliothèque de modèles en un clic dans la Console avec miroir S3 hors ligne pour les installations isolées.',
      en: 'One-click Console Model Library with air-gapped S3 weight mirroring for isolated environments.',
    },
    {
      fr: 'Clusters GPU dédiés avec vLLM et files équitables Kueue pour les modèles 32B–70B+ et la forte concurrence.',
      en: 'Dedicated GPU clusters with vLLM and Kueue fair-share queueing for 32B–70B+ models and high concurrency.',
    },
  ] satisfies Bilingual[],
  faq: [
    {
      question: {
        fr: 'Faut-il obligatoirement un serveur GPU pour commencer ?',
        en: 'Do we need a GPU server to get started?',
      },
      answer: {
        fr: 'Non. Le moteur Ollama intégré tourne déjà sur bare metal CPU pour les modèles compacts quantifiés (0,5B à 8B), les embeddings locaux, le triage documentaire et le RAG interne. Des nœuds GPU dédiés (vLLM / Kueue sur la feuille de route) prennent le relais lorsque vos usages exigent de grands modèles ou une forte concurrence.',
        en: 'No. The built-in Ollama runtime already runs on CPU bare metal for compact quantized models (0.5B–8B), local embeddings, document triage and internal RAG. Dedicated GPU nodes (vLLM / Kueue on the roadmap) step in when your workloads need large models or high concurrency.',
      },
    },
    {
      question: {
        fr: 'Nos prompts ou documents peuvent-ils sortir vers un fournisseur tiers ?',
        en: 'Can our prompts or documents leak to a third-party provider?',
      },
      answer: {
        fr: 'Non. Le moteur Ollama, la passerelle compatible OpenAI et la base vectorielle Qdrant s’exécutent à l’intérieur de votre cluster bare metal, protégés par les NetworkPolicies par défaut. Aucun appel n’est envoyé vers une API LLM externe.',
        en: 'No. The Ollama runtime, OpenAI-compatible gateway and Qdrant vector store run inside your bare-metal cluster behind default-deny NetworkPolicies. Zero requests are sent to external LLM APIs.',
      },
    },
    {
      question: {
        fr: 'Comment intégrer nos applications et outils existants ?',
        en: 'How do we connect our existing applications and tools?',
      },
      answer: {
        fr: 'La plateforme expose une passerelle compatible OpenAI (/v1/ai/openai/chat/completions) : vos applications internes, pipelines et scripts d’agents pointent vers cette adresse sans réécrire le code métier.',
        en: 'The platform exposes an OpenAI-compatible gateway (/v1/ai/openai/chat/completions): your internal applications, pipelines and agent scripts point to that endpoint without rewriting business logic.',
      },
    },
  ],
};
