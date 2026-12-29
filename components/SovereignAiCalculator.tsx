import { useId, useState } from 'react';
import type { Lang } from '@/data/portfolio';
import {
  API_TIERS,
  estimateAiRoi,
  HARDWARE_TIERS,
  WORKLOAD_PROFILES,
  type ApiTierId,
  type HardwareTierId,
  type WorkloadProfileId,
} from '@/lib/ai-roi';

export default function SovereignAiCalculator({
  lang,
}: Readonly<{ lang: Lang }>) {
  const en = lang === 'en';
  const t = (fr: string, eng: string) => (en ? eng : fr);
  const usersId = useId();
  const [users, setUsers] = useState(25);
  const [workload, setWorkload] = useState<WorkloadProfileId>('coding-rag');
  const [apiTier, setApiTier] = useState<ApiTierId>('mid');
  const [hardware, setHardware] = useState<HardwareTierId>('cpu');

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

  const estimate = estimateAiRoi({ users, workload, apiTier, hardware });
  const savesMoney = estimate.monthlySavingsEur > 0;

  const workloads: { id: WorkloadProfileId; label: string; detail: string }[] =
    [
      {
        id: 'light',
        label: t('Chat & synthèses', 'Chat & summaries'),
        detail: `${WORKLOAD_PROFILES.light.tokensPerUserMillions}M ${t('jetons / util. / mois', 'tokens / user / mo')}`,
      },
      {
        id: 'coding-rag',
        label: t('Copilotes code & RAG', 'Coding copilots & RAG'),
        detail: `${WORKLOAD_PROFILES['coding-rag'].tokensPerUserMillions}M ${t('jetons / util. / mois', 'tokens / user / mo')}`,
      },
      {
        id: 'agents',
        label: t('Agents autonomes & CI', 'Autonomous agents & CI'),
        detail: `${WORKLOAD_PROFILES.agents.tokensPerUserMillions}M ${t('jetons / util. / mois', 'tokens / user / mo')}`,
      },
    ];

  const apiOptions: { id: ApiTierId; label: string; detail: string }[] = [
    {
      id: 'mid',
      label: t('API commerciale standard', 'Mid-tier commercial API'),
      detail: `~€${API_TIERS.mid.eurPerMillionBlended.toFixed(2)} / 1M`,
    },
    {
      id: 'frontier',
      label: t('API commerciale avancée', 'Frontier commercial API'),
      detail: `~€${API_TIERS.frontier.eurPerMillionBlended.toFixed(2)} / 1M`,
    },
  ];

  const hardwareOptions: {
    id: HardwareTierId;
    label: string;
    detail: string;
  }[] = [
    {
      id: 'cpu',
      label: t('Bare metal CPU UE (disponible)', 'EU CPU bare metal (live)'),
      detail: `~${eur(HARDWARE_TIERS.cpu.monthlyEur)}/${t('mois', 'mo')} · 0.5B–8B & RAG`,
    },
    {
      id: 'gpu',
      label: t('Nœud GPU UE (feuille de route)', 'EU GPU node (roadmap)'),
      detail: `~${eur(HARDWARE_TIERS.gpu.monthlyEur)}/${t('mois', 'mo')} · 32B–70B vLLM`,
    },
  ];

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
          <div className="ai-roi-scale" aria-hidden="true">
            <span>1</span>
            <span>50</span>
            <span>125</span>
            <span>250</span>
          </div>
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
          </fieldset>

          <fieldset className="ai-roi-group">
            <legend>
              {t(
                'Serveur bare metal UE dédié',
                'Fixed-cost EU bare-metal node',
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
              {t('Volume mensuel estimé', 'Estimated monthly volume')}
            </span>
            <strong>{decimal(estimate.monthlyTokensMillions)}M</strong>
            <small>
              {t(
                'jetons / mois (illimités en local)',
                'tokens / mo (unlimited locally)',
              )}
            </small>
          </div>
          <div className="ai-roi-stat">
            <span>
              {t('API commerciale au jeton', 'Commercial per-token API')}
            </span>
            <strong>
              {eur(estimate.monthlyApiEur)}
              <em>/{t('mois', 'mo')}</em>
            </strong>
            <small>
              {eur(estimate.annualApiEur)} / {t('an', 'year')}
            </small>
          </div>
          <div className="ai-roi-stat ai-roi-stat--ours">
            <span>
              {t('Serveur bare metal UE fixe', 'Fixed EU bare-metal node')}
            </span>
            <strong>
              {eur(estimate.monthlySelfHostedEur)}
              <em>/{t('mois', 'mo')}</em>
            </strong>
            <small>
              ~€{decimal(estimate.effectiveEurPerMillion)} / 1M{' '}
              {t('jetons', 'tokens')}
            </small>
          </div>
        </div>

        <p
          className={`ai-roi-summary${savesMoney ? ' ai-roi-summary--positive' : ''}`}
        >
          {savesMoney
            ? t(
                `Économie estimée : ${eur(estimate.monthlySavingsEur)} / mois (${eur(estimate.annualSavingsEur)} / an) par rapport à une API facturée au jeton — rentabilisé dès ${estimate.breakEvenUsers} utilisateurs sur ce profil.`,
                `Estimated savings: ${eur(estimate.monthlySavingsEur)} / month (${eur(estimate.annualSavingsEur)} / year) versus pay-per-token APIs — breaking even from ${estimate.breakEvenUsers} active users on this profile.`,
              )
            : t(
                `Sur ce petit volume (${decimal(estimate.monthlyTokensMillions)}M jetons/mois), l’API au jeton reste moins chère que ce serveur dédié ; le seuil de rentabilité financière se situe autour de ${estimate.breakEvenUsers} utilisateurs (hors valeur de souveraineté et confidentialité).`,
                `At this small volume (${decimal(estimate.monthlyTokensMillions)}M tokens/month), pay-per-token APIs cost less than a dedicated node; financial break-even is around ${estimate.breakEvenUsers} active users (before counting sovereignty and data control).`,
              )}
        </p>

        <p className="ai-roi-footnote">
          {t(
            'Hypothèses indicatives vérifiées en décembre 2026 : répartition 75 % jetons d’entrée / 25 % de sortie (standard ~2,50 € / 10,50 € par million, avancée ~4,50 € / 19,50 € par million) comparée aux tarifs publics indicatifs de location bare metal européen (~180 €/mois CPU 16 cœurs, ~450 €/mois GPU dédié), hors accompagnement ou licence Swirl éventuels.',
            'Illustrative assumptions checked in December 2026: 75% input / 25% output token split (mid-tier ~€2.50 / €10.50 per million, frontier ~€4.50 / €19.50 per million) compared against illustrative European bare-metal server rental rates (~€180/mo 16-core CPU, ~€450/mo dedicated GPU), excluding optional Swirl onboarding or support.',
          )}
        </p>
      </div>
    </div>
  );
}
