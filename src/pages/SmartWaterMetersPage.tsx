import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Droplets,
  Gauge,
  Globe,
  Mail,
  MapPin,
  Phone,
  Radio,
  ShieldAlert,
} from 'lucide-react';
import {
  DEPLOYMENT_WORKFLOW,
  DROPWISE_PARTNER,
  KAMSTRUP_INFO,
  SMART_WATER_FAQS,
  SMART_WATER_HERO,
  TELEMETRY_PREVIEWS,
  ULTRASONIC_ADVANTAGES,
  WATER_METER_MODELS,
} from '../data/productsData';
import { Band, BandHeader } from '../components/ui/Band';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EditorialRow } from '../components/ui/EditorialRow';
import { FaqList } from '../components/ui/FaqList';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { WaterMeterIllustration } from '../components/ui/WaterMeterIllustration';
import { WaterDashboardSnapshot } from '../components/ui/WaterDashboardSnapshot';
import type { TelemetryPreviewItem } from '../types';
import { TONE } from '../lib/tone';

const light = TONE.light;
const wash = TONE.wash;
const dark = TONE.ink;

const TELEMETRY_ICONS = {
  overview: Activity,
  leak: Droplets,
  burst: BellRing,
  tamper: ShieldAlert,
} as const;

/**
 * Full product page for Smart Water Meters (`/products/smart-water-meters`).
 *
 * Translates the Smart Water Metering brochure into VDOIT's light / wash / ink
 * editorial band rhythm while preserving every technical specification, Kamstrup
 * hardware context, Dropwise installation partnership, and live dashboard metric.
 */
export const SmartWaterMetersPage: React.FC = () => {
  const [dashboardView, setDashboardView] = useState<TelemetryPreviewItem['id']>('overview');

  return (
    <>
    {/* 1 — Light header: breadcrumbs, title, CTA, and partner bar. */}
    <Band tone="light" size="page">
      <RevealGroup trigger="mount" stagger={0.06} className="max-w-5xl">
        <RevealItem>
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: 'Smart Water Meters' },
            ]}
          />
        </RevealItem>

        <RevealItem>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
            <Droplets aria-hidden="true" className="h-3.5 w-3.5" />
            {SMART_WATER_HERO.eyebrow}
          </span>
        </RevealItem>

        <RevealItem>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
            {SMART_WATER_HERO.title}
          </h1>
        </RevealItem>

        <RevealItem>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft md:text-xl">
            {SMART_WATER_HERO.lede}
          </p>
        </RevealItem>

        <RevealItem>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/contact?interest=Smart+Water+Meters"
              className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none ${light.solidButton} ${light.focusRing}`}
            >
              Request an on-site audit
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href="#meter-range"
              className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none ${light.ghostButton} ${light.focusRing}`}
            >
              Explore Kamstrup models
            </a>
          </div>
        </RevealItem>
      </RevealGroup>

      <Reveal trigger="mount" delay={0.22}>
        <div className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-mute">
              Ultrasonic OEM
            </p>
            <p className="mt-2 text-lg font-semibold tracking-tight text-ink">
              {KAMSTRUP_INFO.name} (Denmark)
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              flowIQ® 2200 · 3200 · 4200 (MID &amp; IP68)
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-mute">
              {DROPWISE_PARTNER.role}
            </p>
            <div className="mt-2 flex items-center gap-3">
              <img
                src={DROPWISE_PARTNER.logoSrc}
                alt="Dropwise — Installation Partner"
                width={170}
                height={42}
                className="h-9 w-auto"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-mute">
              Calibration &amp; Standards
            </p>
            <p className="mt-2 text-lg font-semibold tracking-tight text-ink">
              {DROPWISE_PARTNER.certification}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              ISO/EN-compliant installation &amp; SLA-backed service
            </p>
          </div>
        </div>
      </Reveal>
    </Band>

    {/* 2 — Wash. The Problem statement from the brochure. */}
    <Band tone="wash" size="md">
      <Reveal>
        <BandHeader
          eyebrow={SMART_WATER_HERO.problemEyebrow}
          title={SMART_WATER_HERO.problemTitle}
          lede="Smart ultrasonic water metering turns hidden distribution losses into actionable visibility for residential societies, commercial towers, industries, and utilities."
        />
      </Reveal>

      <RevealGroup stagger={0.05} className="mt-12 grid gap-8 md:grid-cols-3">
        {SMART_WATER_HERO.problemQuestions.map((question, index) => (
          <RevealItem key={question}>
            <div className="h-full border-t border-brand-200 pt-6">
              <p className="font-mono text-xs tabular-nums text-ink-mute">
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="mt-4 text-xl font-semibold tracking-tight text-ink text-balance">
                {question}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Band>

    {/* 3 — Light. Kamstrup (OEM) + Dropwise (Installation Partner with logo). */}
    <Band tone="light" size="lg">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Kamstrup Overview */}
        <Reveal>
          <div className="flex h-full flex-col border-t border-line pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-600">
              Metering technology · {KAMSTRUP_INFO.origin}
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
              Powered by {KAMSTRUP_INFO.name}.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              {KAMSTRUP_INFO.summary}
            </p>

            <ul className="mt-8">
              {KAMSTRUP_INFO.highlights.map(item => (
                <li
                  key={item}
                  className="flex gap-4 border-t border-line py-4 text-base leading-relaxed text-ink-soft"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Dropwise Installation Partner */}
        <Reveal delay={0.08}>
          <div className="flex h-full flex-col rounded-3xl border border-line bg-brand-50/60 p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand-700">
                {DROPWISE_PARTNER.role}
              </span>
              <span className="inline-flex items-center rounded-full border border-brand-200 bg-white px-3.5 py-1 text-xs font-semibold text-ink">
                {DROPWISE_PARTNER.certification}
              </span>
            </div>

            <div className="mt-6 inline-flex w-fit rounded-2xl border border-line bg-white px-5 py-3.5">
              <img
                src={DROPWISE_PARTNER.logoSrc}
                alt="Dropwise — Predict, Preserve, Prevent"
                width={220}
                height={54}
                className="h-12 w-auto"
              />
            </div>

            <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {DROPWISE_PARTNER.name} &mdash; {DROPWISE_PARTNER.role}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              {DROPWISE_PARTNER.summary}
            </p>

            <dl className="mt-8 space-y-3 border-t border-brand-200/70 pt-6 text-sm text-ink-soft">
              <div className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <a
                  href={`mailto:${DROPWISE_PARTNER.email}`}
                  className={`hover:text-brand-600 focus-visible:outline-none ${light.focusRing}`}
                >
                  {DROPWISE_PARTNER.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Globe aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <a
                  href={DROPWISE_PARTNER.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hover:text-brand-600 focus-visible:outline-none ${light.focusRing}`}
                >
                  www.dropwiseindia.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{DROPWISE_PARTNER.phones.join(' / ')}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{DROPWISE_PARTNER.address}</span>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </Band>

    {/* 4 — Ink. Why Ultrasonic? + Mechanical vs Ultrasonic Comparison. */}
    <Band tone="ink" size="lg">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal>
          <p className={`text-xs font-medium uppercase tracking-[0.18em] ${dark.meta}`}>
            {ULTRASONIC_ADVANTAGES.eyebrow}
          </p>
          <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white md:text-5xl">
            {ULTRASONIC_ADVANTAGES.title}
          </h2>
          <p className={`mt-6 max-w-xl text-lg leading-relaxed ${dark.body}`}>
            {ULTRASONIC_ADVANTAGES.description}
          </p>

          <ul className="mt-10 space-y-6">
            {ULTRASONIC_ADVANTAGES.keyPoints.map((point, index) => (
              <li
                key={point.title}
                className="grid grid-cols-[auto_1fr] items-start gap-5 border-t border-white/10 pt-6"
              >
                <span className={`pt-1 font-mono text-xs tabular-nums ${dark.accent}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">{point.title}</h3>
                  <p className={`mt-2 text-base leading-relaxed ${dark.body}`}>{point.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-center rounded-3xl border border-white/15 bg-white/[0.03] p-8 md:p-10">
            <p className={`text-xs font-medium uppercase tracking-[0.18em] ${dark.accent}`}>
              Mechanical vs. Ultrasonic
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
              Sustained accuracy without mechanical wear.
            </h3>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/15 text-xs font-medium uppercase tracking-[0.16em] text-white/50">
                    <th className="py-3 pr-4">Feature</th>
                    <th className="py-3 pr-4">Mechanical</th>
                    <th className="py-3 text-brand-300">Ultrasonic</th>
                  </tr>
                </thead>
                <tbody>
                  {ULTRASONIC_ADVANTAGES.comparison.map(row => (
                    <tr key={row.feature} className="border-b border-white/10">
                      <th scope="row" className="py-5 pr-4 text-sm font-semibold text-white">
                        {row.feature}
                      </th>
                      <td className="py-5 pr-4 text-sm text-white/65">{row.mechanical}</td>
                      <td className="py-5 text-sm font-medium text-brand-200">{row.ultrasonic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
              <div>
                <p className="text-3xl font-semibold tracking-tight text-brand-300">0.9 l/h</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-white/60">
                  Lowest start flow
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-tight text-brand-300">Up to 20 yrs</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-white/60">
                  Battery longevity
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Band>

    {/* 5 — Light. Our Meter Range & Specs at a Glance. */}
    <Band tone="light" size="lg" id="meter-range">
      <Reveal>
        <BandHeader
          eyebrow="Our meter range · Built to Measure. Designed to Connect."
          title="The right meter for every point in your networks."
          lede="One supplier for every size — from a single apartment sub-meter to DN300 bulk industrial and district mains."
        />
      </Reveal>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {WATER_METER_MODELS.map(model => (
          <Reveal key={model.id}>
            <article
              id={model.id}
              className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors hover:border-brand-300 md:p-8"
            >
              <div className="space-y-5">
                <WaterMeterIllustration modelId={model.id} className="w-full" />

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-600">
                    {model.manufacturer} &middot; {model.certifications}
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-ink">
                    {model.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-ink">
                    {model.highlightMetric}{' '}
                    <span className="font-normal text-ink-mute">· {model.highlightLabel}</span>
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-ink-soft">{model.summary}</p>

              <dl className="mt-7 divide-y divide-line border-t border-line text-sm">
                <div className="grid grid-cols-[118px_1fr] gap-3 py-3.5">
                  <dt className="font-medium text-ink-mute">Best for</dt>
                  <dd className="text-ink">{model.bestFor}</dd>
                </div>
                <div className="grid grid-cols-[118px_1fr] gap-3 py-3.5">
                  <dt className="font-medium text-ink-mute">Size &amp; flow</dt>
                  <dd className="text-ink">{model.sizeAndFlow}</dd>
                </div>
                <div className="grid grid-cols-[118px_1fr] gap-3 py-3.5">
                  <dt className="font-medium text-ink-mute">Range</dt>
                  <dd className="text-ink">{model.rangeOrAccuracy}</dd>
                </div>
                <div className="grid grid-cols-[118px_1fr] gap-3 py-3.5">
                  <dt className="font-medium text-ink-mute">Leak &amp; alarms</dt>
                  <dd className="text-ink">{model.leakDetectionOrAlarms}</dd>
                </div>
                <div className="grid grid-cols-[118px_1fr] gap-3 py-3.5">
                  <dt className="font-medium text-ink-mute">Power</dt>
                  <dd className="text-ink">{model.power}</dd>
                </div>
                <div className="grid grid-cols-[118px_1fr] gap-3 py-3.5">
                  <dt className="font-medium text-ink-mute">Data</dt>
                  <dd className="flex items-start gap-2 text-ink">
                    <Radio aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{model.dataProtocols}</span>
                  </dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </Band>

    {/* 6 — Wash. Dashboard & Analytics. */}
    <Band tone="wash" size="lg" id="dashboard-analytics">
      <Reveal>
        <BandHeader
          eyebrow="Dashboard & analytics"
          title="The whole society on one screen."
          lede="Live consumption telemetry and automated exception alarms across web and mobile — giving facility and audit teams instant visibility into leaks, bursts, tampering, and top consumers."
        />
      </Reveal>

      <Reveal delay={0.06} className="mt-12">
        <WaterDashboardSnapshot activeTab={dashboardView} onTabChange={setDashboardView} />
      </Reveal>

      <RevealGroup stagger={0.06} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {TELEMETRY_PREVIEWS.map(item => {
          const Icon = TELEMETRY_ICONS[item.id];
          const selected = dashboardView === item.id;
          return (
            <RevealItem key={item.id}>
              <button
                type="button"
                onClick={() => setDashboardView(item.id)}
                aria-pressed={selected}
                className={`flex h-full w-full flex-col rounded-3xl border bg-white p-6 text-left transition-colors focus-visible:outline-none ${wash.focusRing} ${
                  selected
                    ? 'border-brand-600 ring-1 ring-brand-600/20'
                    : 'border-brand-200/80 hover:border-brand-400'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-brand-600">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    {item.eyebrow}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-700">
                    {item.statusTag}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>

                <div className="mt-auto w-full pt-5">
                  <div className="flex items-baseline justify-between gap-2 border-t border-line pt-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute">
                      {item.metricLabel}
                    </span>
                    <span className="text-lg font-semibold tracking-tight text-brand-600">
                      {item.metricValue}
                    </span>
                  </div>
                </div>
              </button>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Band>

    {/* 7 — Light. How We Work (5 steps). */}
    <Band tone="light" size="lg">
      <Reveal>
        <BandHeader
          eyebrow="How we work"
          title="From site audit to support, we stay with you."
          lede="A turnkey five-stage deployment lifecycle engineered with Dropwise to ensure accurate sizing, reliable wireless coverage, and long-term uptime."
        />
      </Reveal>

      <div className="mt-16">
        {DEPLOYMENT_WORKFLOW.map(step => (
          <Reveal key={step.step} delay={step.step * 0.04}>
            <EditorialRow
              index={step.step}
              title={step.title}
              description={step.description}
            />
          </Reveal>
        ))}
        <div className="border-t border-line" />
      </div>
    </Band>

    {/* 8 — Wash. FAQs. */}
    <Band tone="wash" size="lg">
      <BandHeader
        eyebrow="Questions"
        title="What buyers and facility teams ask."
      />
      <Reveal className="mt-16">
        <FaqList items={SMART_WATER_FAQS} />
      </Reveal>
    </Band>

    {/* 9 — Light close. Request on-site audit or project proposal. */}
    <Band tone="light" size="lg">
      <Reveal>
        <div className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-600">
            Ready to meter smarter?
          </p>
          <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-ink md:text-6xl">
            Request an on-site audit or project proposal.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
            Share your building, society, campus, or industrial piping requirements. Our team and
            Installation Partner Dropwise will size the right Kamstrup flowIQ® meters and network
            architecture for your site.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact?interest=Smart+Water+Meters"
              className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none ${light.solidButton} ${light.focusRing}`}
            >
              Book an on-site audit
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to="/products"
              className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none ${light.ghostButton} ${light.focusRing}`}
            >
              <Gauge aria-hidden="true" className="h-4 w-4" />
              Back to Products
            </Link>
          </div>
        </div>
      </Reveal>
    </Band>
    </>
  );
};
