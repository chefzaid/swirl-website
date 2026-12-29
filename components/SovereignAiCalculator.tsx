import { useId, useState } from 'react';
import type { Lang } from '@/data/portfolio';
import {
  API_TIERS,
  estimateAiRoi,
  HARDWARE_TIERS,
  SEAT_SUBSCRIPTION_EUR_PER_USER,
  WORKLOAD_PROFILES,
  type ApiTierId,
  type HardwareTierId,
  type WorkloadProfileId,
} from '@/lib/ai-roi';

const TEAM_PRESETS = [5, 25, 50, 100, 250] as const;

export default function SovereignAiCalculator({
  lang,
}: Readonly<{ lang: Lang }>) {
  const en = lang === 'en';
  const t = (fr: string, eng: string) => (en ? eng : fr);
  const usersId = useId();
  const seatsId = useId();
  const [users, setUsers] = useState(25);
  const [workload, setWorkload] = useState<WorkloadProfileId>('coding-rag');
  const [apiTier, setApiTier] = useState<ApiTierId>('balanced');
  const [hardware, setHardware] = useState<HardwareTierId>('standard');
  const [includeSeats, setIncludeSeats] = useState(true);

  const locale = en ? 'en-US' : 'fr-FR';
  const eur = (value: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(value);
  const decimal = (value: number) =>
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: 2,
      minimumFractionDigits: value < 10 ? 1 : 0,
    }).format(value);
  const formatTokens = (millions: number) =>
    millions >= 1000
      ? `${decimal(millions / 1000)}${en ? 'B' : ' Md'}`
      : `${decimal(millions)}M`;

  const estimate = estimateAiRoi({
    users,
    workload,
    apiTier,
    hardware,
    includeSeats,
  });
  const savesMoney = estimate.monthlySavingsEur > 0;
  const activeHardware = HARDWARE_TIERS[hardware];

  const workloads: { id: WorkloadProfileId; label: string; detail: string }[] =
    [
      {
        id: 'chat-rag',
        label: t('Chat d’entreprise & RAG', 'Company chat & RAG'),
        detail: `${WORKLOAD_PROFILES['chat-rag'].tokensPerUserMillions}M ${t('jetons/util. · max', 'tokens/user · up to')} ${WORKLOAD_PROFILES['chat-rag'].usersPerNode[hardware]}/${t('serveur', 'server')}`,
      },
      {
        id: 'coding-rag',
        label: t('Assistants de code & RAG', 'IDE coding agents & RAG'),
        detail: `${WORKLOAD_PROFILES['coding-rag'].tokensPerUserMillions}M ${t('jetons/util. · max', 'tokens/user · up to')} ${WORKLOAD_PROFILES['coding-rag'].usersPerNode[hardware]}/${t('serveur', 'server')}`,
      },
      {
        id: 'agents',
        label: t('Agents autonomes & CI', 'Autonomous agents & CI'),
        detail: `${WORKLOAD_PROFILES.agents.tokensPerUserMillions}M ${t('jetons/util. · max', 'tokens/user · up to')} ${WORKLOAD_PROFILES.agents.usersPerNode[hardware]}/${t('serveur', 'server')}`,
      },
    ];

  const apiOptions: { id: ApiTierId; label: string; detail: string }[] = [
    {
      id: 'balanced',
      label: t('API commerciale équilibrée', 'Balanced commercial API'),
      detail: `~€${API_TIERS.balanced.eurPerMillionBlended.toFixed(2)} / 1M`,
    },
    {
      id: 'frontier',
      label: t('API raisonnement avancé', 'Frontier reasoning API'),
      detail: `~€${API_TIERS.frontier.eurPerMillionBlended.toFixed(2)} / 1M`,
    },
  ];

  const hardwareOptions: {
    id: HardwareTierId;
    label: string;
    detail: string;
  }[] = [
    {
      id: 'standard',
      label: t(
        'Serveur IA UE dédié (48–96 Go VRAM)',
        'Dedicated EU GPU node (48–96 GB VRAM)',
      ),
      detail: `${eur(HARDWARE_TIERS.standard.monthlyEurPerNode)}/${t('mois', 'mo')} · ~${eur(HARDWARE_TIERS.standard.serverRentalEur)} + ${t('marge', 'margin')}`,
    },
    {
      id: 'high-throughput',
      label: t(
        'Serveur haute densité UE (80–96 Go H100)',
        'High-throughput EU GPU node (80–96 GB H100)',
      ),
      detail: `${eur(HARDWARE_TIERS['high-throughput'].monthlyEurPerNode)}/${t('mois', 'mo')} · 2× ${t('capacité', 'capacity')}`,
    },
  ];

  const serverWord = (count: number) =>
    en
      ? count === 1
        ? 'server'
        : 'servers'
      : count === 1
        ? 'serveur'
        : 'serveurs';

  return (
    <div className="ai-roi">
      <div className="ai-roi-controls">
        <div className="ai-roi-field">
          <div className="ai-roi-label-row">
            <label htmlFor={usersId}>
              {t('Taille de l’équipe active', 'Active team size')}
            </label>
            <strong className="ai-roi-value">
              {estimate.users} {t('utilisateurs', 'users')}
            </strong>
          </div>
          <input
            id={usersId}
            className="ai-roi-range"
            type="range"
            min={1}
            max={250}
            step={1}
            value={users}
            onChange={(event) => {
              setUsers(Number(event.target.value));
            }}
          />
          <fieldset
            className="ai-roi-presets"
            aria-label={t('Tailles types', 'Team size presets')}
          >
            {TEAM_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                className={`ai-roi-preset${users === preset ? ' selected' : ''}`}
                aria-pressed={users === preset}
                onClick={() => {
                  setUsers(preset);
                }}
              >
                {preset} {t('util.', 'users')}
              </button>
            ))}
          </fieldset>
        </div>

        <fieldset className="ai-roi-group">
          <legend>{t('Intensité d’usage IA', 'AI workload intensity')}</legend>
          <div className="ai-roi-choices">
            {workloads.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ai-roi-choice${workload === item.id ? ' selected' : ''}`}
                aria-pressed={workload === item.id}
                onClick={() => {
                  setWorkload(item.id);
                }}
              >
                <span>{item.label}</span>
                <small>{item.detail}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="ai-roi-split">
          <fieldset className="ai-roi-group">
            <legend>
              {t(
                'API commerciale de référence',
                'Commercial per-token API baseline',
              )}
            </legend>
            <div className="ai-roi-choices ai-roi-choices--two">
              {apiOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ai-roi-choice${apiTier === item.id ? ' selected' : ''}`}
                  aria-pressed={apiTier === item.id}
                  onClick={() => {
                    setApiTier(item.id);
                  }}
                >
                  <span>{item.label}</span>
                  <small>{item.detail}</small>
                </button>
              ))}
            </div>
            <label className="ai-roi-toggle" htmlFor={seatsId}>
              <input
                id={seatsId}
                type="checkbox"
                checked={includeSeats}
                onChange={(event) => {
                  setIncludeSeats(event.target.checked);
                }}
              />
              <span>
                {t(
                  `Inclure les licences IA par siège (${eur(SEAT_SUBSCRIPTION_EUR_PER_USER)}/util./mois)`,
                  `Include commercial AI seats (${eur(SEAT_SUBSCRIPTION_EUR_PER_USER)}/user/mo)`,
                )}
              </span>
            </label>
          </fieldset>

          <fieldset className="ai-roi-group">
            <legend>
              {t(
                'Dimensionnement serveur bare metal UE',
                'EU bare-metal server sizing',
              )}
            </legend>
            <div className="ai-roi-choices ai-roi-choices--two">
              {hardwareOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ai-roi-choice${hardware === item.id ? ' selected' : ''}`}
                  aria-pressed={hardware === item.id}
                  onClick={() => {
                    setHardware(item.id);
                  }}
                >
                  <span>{item.label}</span>
                  <small>{item.detail}</small>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="ai-roi-results" aria-live="polite">
        <div className="ai-roi-cards">
          <div className="ai-roi-stat">
            <span>
              {t('Cluster UE dimensionné', 'Sized EU server cluster')}
            </span>
            <strong>
              {estimate.nodeCount} {serverWord(estimate.nodeCount)}
            </strong>
            <small>
              {t(
                `Jusqu’à ${estimate.maxCapacityUsers} util. actifs (${estimate.utilizationPercent} % de charge)`,
                `Up to ${estimate.maxCapacityUsers} active users (${estimate.utilizationPercent}% load)`,
              )}
            </small>
          </div>
          <div className="ai-roi-stat">
            <span>
              {t('Volume mensuel estimé', 'Estimated monthly volume')}
            </span>
            <strong>{formatTokens(estimate.monthlyTokensMillions)}</strong>
            <small>
              {t(
                'jetons / mois (illimités sur vos serveurs)',
                'tokens / mo (unlimited on your servers)',
              )}
            </small>
          </div>
          <div className="ai-roi-stat">
            <span>
              {t('Coût commercial estimé', 'Estimated commercial spend')}
            </span>
            <strong>
              {eur(estimate.monthlyCommercialEur)}
              <em>/{t('mois', 'mo')}</em>
            </strong>
            <small>
              {eur(estimate.commercialPerUserEur)}/{t('util.', 'user')} ·{' '}
              {includeSeats
                ? t(
                    `${eur(estimate.monthlyApiOnlyEur)} API + ${eur(estimate.monthlySeatsEur)} sièges`,
                    `${eur(estimate.monthlyApiOnlyEur)} API + ${eur(estimate.monthlySeatsEur)} seats`,
                  )
                : `${eur(estimate.annualCommercialEur)} / ${t('an', 'yr')}`}
            </small>
          </div>
          <div className="ai-roi-stat ai-roi-stat--ours">
            <span>
              {t('Cluster Swirl Cloud estimé', 'Estimated Swirl Cloud cluster')}
            </span>
            <strong>
              {eur(estimate.monthlySelfHostedEur)}
              <em>/{t('mois', 'mo')}</em>
            </strong>
            <small>
              {eur(estimate.selfHostedPerUserEur)}/{t('util.', 'user')} ·{' '}
              {estimate.nodeCount} × ({eur(activeHardware.serverRentalEur)} +{' '}
              {eur(activeHardware.platformMarginEur)})
            </small>
          </div>
        </div>

        <p
          className={`ai-roi-summary${savesMoney ? ' ai-roi-summary--positive' : ''}`}
        >
          {savesMoney
            ? t(
                `Économie estimée : ${eur(estimate.monthlySavingsEur)} / mois (${eur(estimate.annualSavingsEur)} / an) avec ${estimate.nodeCount} ${serverWord(estimate.nodeCount)} dédiés (~€${decimal(estimate.effectiveEurPerMillion)} / 1M jetons) — rentable dès ${estimate.breakEvenUsers} utilisateurs sur ce profil.`,
                `Estimated savings: ${eur(estimate.monthlySavingsEur)} / month (${eur(estimate.annualSavingsEur)} / year) on ${estimate.nodeCount} dedicated ${serverWord(estimate.nodeCount)} (~€${decimal(estimate.effectiveEurPerMillion)} / 1M tokens) — breaking even from ${estimate.breakEvenUsers} active users on this profile.`,
              )
            : t(
                `Sur ce petit volume (${formatTokens(estimate.monthlyTokensMillions)} jetons/mois), la facturation commerciale reste inférieure au coût d’un serveur dédié ; le seuil de rentabilité financière se situe autour de ${estimate.breakEvenUsers} utilisateurs (hors valeur de souveraineté et confidentialité).`,
                `At this small volume (${formatTokens(estimate.monthlyTokensMillions)} tokens/month), commercial billing stays below one dedicated server; financial break-even is around ${estimate.breakEvenUsers} active users (before counting sovereignty and data control).`,
              )}
        </p>

        <p className="ai-roi-footnote">
          {t(
            'Estimation indicative vérifiée en décembre 2026 (non contractuelle) : base 75 % entrée / 25 % sortie (API équilibrée ~1,90 € / 9,50 € par million, raisonnement avancé ~3,80 € / 19,00 € par million ; le cache de prompt commercial peut réduire le taux d’entrée effectif sur les contextes répétitifs). Le dimensionnement ajoute automatiquement des serveurs dédiés selon la concurrence (1 serveur standard ~900 € location bare metal UE + 250 € marge plateforme/exploitation = 1 150 €/mois pour jusqu’à 20 développeurs code & RAG, 12 en agents lourds ou 35 en chat/RAG). Aujourd’hui Swirl Cloud exécute Ollama en CPU ; l’orchestration GPU multi-nœuds (vLLM / Kueue) est sur la feuille de route.',
            'Illustrative estimate checked in December 2026 (not a binding quote): 75% input / 25% output split (balanced API ~€1.90 / €9.50 per million, frontier reasoning ~€3.80 / €19.00 per million; commercial prompt caching can lower effective input rates on repeated contexts). Sizing automatically adds dedicated servers as team concurrency grows (1 standard node ~€900 EU bare-metal rental + €250 platform/ops margin = €1,150/mo for up to 20 coding & RAG developers, 12 heavy agent users, or 35 chat/RAG users). Swirl Cloud runs CPU Ollama today; multi-node GPU orchestration (vLLM / Kueue) is on the roadmap.',
          )}
        </p>
      </div>
    </div>
  );
}
