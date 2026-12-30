---
title: 'IA open source souveraine sans facturation au jeton'
description: 'Pourquoi les API LLM commerciales font exploser coûts, quotas et exposition CLOUD Act, et comment l’auto-hébergement sur bare metal UE y répond.'
heading: 'IA open source souveraine sans facturation au jeton'
lead: 'Assistants de code, recherche RAG interne et agents autonomes consomment des millions de jetons chaque semaine. Quand chaque requête part vers une API commerciale américaine, la facture dérape et vos dépôts, contrats et données clients quittent votre juridiction. Auto-héberger des modèles open-weight sur bare metal européen remplace la facturation au jeton par un coût serveur fixe et une souveraineté complète.'
published: 2026-12-29
updated: 2026-12-29
sources:
  - label: 'Règlement (UE) 2024/1689 (AI Act), article 50, EUR-Lex'
    url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'
  - label: 'Règlement (UE) 2016/679 (RGPD), articles 28, 32 et 48, EUR-Lex'
    url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj'
  - label: '18 U.S.C. § 2713 : conservation et communication obligatoires (CLOUD Act américain)'
    url: 'https://www.law.cornell.edu/uscode/text/18/2713'
  - label: 'Directive (UE) 2022/2555 (NIS2) et Règlement (UE) 2022/2554 (DORA), EUR-Lex'
    url: 'https://eur-lex.europa.eu/eli/reg/2022/2554/oj'
  - label: 'Documentation Ollama : moteur d’exécution local de modèles open-weight'
    url: 'https://docs.ollama.com/'
  - label: 'Documentation Qdrant : base vectorielle open source'
    url: 'https://qdrant.tech/documentation/'
---

## Pourquoi les factures au jeton dérapent rapidement

Une API LLM commerciale paraît peu coûteuse pendant un pilote : quelques questions ponctuelles représentent quelques euros par mois. L’équation bascule dès que l’entreprise déploie trois usages quotidiens :

- **Assistants de code et indexation de dépôts :** chaque complétion ou modification multi-fichiers transmet des dizaines de milliers de jetons de contexte, d’historique et de retours d’outils.
- **Recherche RAG interne sur les documents d’entreprise :** le découpage de contrats, tickets, procédures et rapports financiers génère un flux continu d’embeddings et de fenêtres de contexte volumineuses à chaque requête.
- **Boucles d’agents autonomes et automatisation CI :** un seul agent de revue de code, de triage ou d’analyse enchaîne couramment 15 à 50 appels LLM en renvoyant à chaque tour un contexte qui grossit.

Apparaît alors l’**anxiété du jeton** : les équipes se brident dans leur usage, les responsables plafonnent les automatisations, et les limites de débit du fournisseur bloquent les chaînes en période de pic. À cela s’ajoutent les hausses tarifaires unilatérales, les retraits de modèles et les changements silencieux de comportement.

## Exposition souveraine et réglementaire des API LLM commerciales

Le coût n’est que la moitié du sujet. Les prompts envoyés vers une API externe contiennent rarement des exemples anodins : ils transportent du code propriétaire, des grilles tarifaires, des contrats clients, des dossiers RH, juridiques, financiers ou de santé.

- **Juridiction du CLOUD Act américain :** même avec un point d’accès européen ou une promesse de non-rétention, un fournisseur contrôlé par une maison mère américaine reste soumis à 18 U.S.C. § 2713 (voir [notre guide sur le CLOUD Act](/ressources/cloud-act/)).
- **RGPD et chaîne de sous-traitance :** tout fournisseur d’IA externe devient un sous-traitant (article 28) dont la journalisation, la modération et les sous-traitants ultérieurs doivent être encadrés par un DPA et audités.
- **Transparence au titre de l’article 50 de l’EU AI Act :** le règlement européen impose d’informer clairement les utilisateurs lorsqu’ils interagissent avec un système d’IA ou reçoivent un contenu généré, avec une gouvernance traçable des modèles utilisés.
- **Risque fournisseur NIS2, DORA et ISO 27001 :** exposer des journaux d’incidents, du code interne ou des données clients à une API tierce élargit votre registre de risques TIC et complique les questionnaires sécurité de vos clients.

## Ce que change l’auto-hébergement de modèles open-weight

Les modèles open-weight — tels que **Mistral**, **Qwen**, **Llama**, **DeepSeek** ou **Gemma**, associés à des modèles d’embeddings locaux — se téléchargent une fois et s’exécutent entièrement dans votre propre cluster bare metal européen avec des briques standard comme **Ollama** et **Qdrant**.

1. **Coût fixe prévisible, usage illimité :** une fois le serveur payé, consommer 50 millions ou 500 millions de jetons par mois ne change pas votre facture d’infrastructure. Les équipes cessent de rationner les prompts, la ré-indexation RAG ou les agents nocturnes.
2. **Aucune sortie externe :** prompts, code source, contrats et vecteurs restent dans votre réseau privé. Une fois les poids stockés localement, l’inférence fonctionne sans aucun accès Internet sortant.
3. **Zéro verrouillage et versions reproductibles :** vous figez exactement la version et la quantification validées ; aucun éditeur ne peut retirer ou altérer un modèle dont dépendent vos processus.
4. **Compatibilité OpenAI :** une passerelle standard `/v1/chat/completions` permet de raccorder extensions IDE, portails internes, scripts d’agents et pipelines CI en changeant simplement l’URL de base et la clé API.

## Dimensionner avec réalisme : bare metal CPU ou nœuds GPU

Il n’est pas nécessaire d’investir d’emblée dans une ferme de GPU coûteuse.

- **Un serveur bare metal CPU moderne** (par exemple 16 cœurs et 64 à 128 Gio de mémoire) fait tourner de manière fiable des modèles open-weight quantifiés compacts (0,5B à 8B paramètres et embeddings locaux) pour la recherche RAG interne, la classification documentaire, le triage de tickets, la synthèse et l’aide légère au développement — sur le matériel déjà loué pour vos applications.
- **Des nœuds GPU dédiés** deviennent pertinents dès que vous visez une forte concurrence d’utilisateurs simultanés, des modèles de raisonnement ou de code de 32B à 70B+ paramètres, ou un streaming à très faible latence sous forte charge.

Séparer les usages — basculer d’abord les embeddings, le triage et le RAG interne sur des serveurs à coût fixe, puis ajouter de la capacité GPU uniquement là où la latence mesurée le justifie — évite le surdimensionnement tout en supprimant immédiatement la dérive des factures API.

## La place de Swirl Cloud

Swirl Cloud inclut déjà en fonctionnement le socle d’IA souveraine sur bare metal européen :

- **Moteur d’exécution Ollama intégré au cluster**, sans aucune sortie externe pour l’inférence de modèles open-weight ;
- **Passerelle compatible OpenAI** (`/v1/ai/openai/chat/completions`) avec suivi des coûts en euros par projet et en-têtes de transparence **EU AI Act article 50** ;
- **RAG Workbench** cloisonné par projet dans la Console Cloud (stockage relationnel compatible pgvector avec contrôle d’accès aux sources), complété par une base vectorielle **Qdrant** autonome pour vos applications.

Pour rester strictement fidèle à ce qui est déployé aujourd’hui, les étapes suivantes restent clairement inscrites sur la feuille de route : interface de chat d’entreprise SSO clé en main (Open WebUI), point d’accès authentifié externe/IDE (`ai.<domaine>`), bibliothèque de modèles en un clic dans la Console avec miroir S3 hors ligne, et clusters GPU dédiés (`vLLM` / Kueue). Voir [l’IA souveraine sur Swirl Cloud](/swirl-cloud/ia-souveraine/), [le comparatif Swirl Cloud](/swirl-cloud/comparatif/) et [où vont vos données](/swirl-cloud/souverainete/).
