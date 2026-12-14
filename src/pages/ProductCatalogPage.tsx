import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Droplets } from 'lucide-react';
import {
  DROPWISE_PARTNER,
  KAMSTRUP_INFO,
  PRODUCT_CATALOG,
  WATER_METER_MODELS,
} from '../data/productsData';
import { Band, BandHeader } from '../components/ui/Band';
import { PageHero } from '../components/layout/PageHero';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { TONE } from '../lib/tone';

const light = TONE.light;

/**
 * The `/products` index page.
 *
 * Built to accommodate ongoing product additions over time, starting with
 * Smart Water Meters powered by Kamstrup ultrasonic hardware and Dropwise
 * installation delivery.
 */
export const ProductCatalogPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Products"
      title={
        <>
          Connected hardware.
          <br />
          Built for real-world scale.
        </>
      }
      lede="An expanding portfolio of production-grade smart infrastructure and connected telemetry solutions — starting with ultrasonic Smart Water Meters."
    />

    <Band tone="light" size="sm">
      <div className="space-y-12">
        {PRODUCT_CATALOG.map((item, index) => (
          <Reveal key={item.id}>
            <article className="grid gap-12 border-t border-line pt-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-ink-mute">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-brand-600">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                    {item.badge}
                  </span>
                </div>

                <h2 className="mt-6 text-balance text-3xl font-semibold tracking-[-0.03em] text-ink md:text-5xl">
                  {item.title}
                </h2>

                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">
                  {item.tagline}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
                  {item.summary}
                </p>

                <ul className="mt-8">
                  {item.highlights.map(highlight => (
                    <li
                      key={highlight}
                      className="flex gap-5 border-t border-line py-4 text-base leading-relaxed text-ink-soft"
                    >
                      <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-brand-300" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line pt-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={DROPWISE_PARTNER.logoSrc}
                      alt="Dropwise — Installation Partner"
                      width={160}
                      height={40}
                      className="h-9 w-auto"
                    />
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink-mute">
                      {DROPWISE_PARTNER.role}
                    </span>
                  </div>

                  <span className="hidden h-5 w-px bg-line sm:block" aria-hidden="true" />

                  <div className="text-sm text-ink-soft">
                    <span className="font-semibold text-ink">{KAMSTRUP_INFO.name}</span>
                    {' · '}MID &amp; IP68 Ultrasonic Meters
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/products/${item.slug}`}
                    className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none ${light.solidButton} ${light.focusRing}`}
                  >
                    Explore Smart Water Meters
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    to="/contact?interest=Smart+Water+Meters"
                    className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none ${light.ghostButton} ${light.focusRing}`}
                  >
                    Request an on-site audit
                  </Link>
                </div>
              </div>

              {/* Right-hand editorial preview card showing the Kamstrup meter tiers */}
              <div className="flex flex-col justify-between rounded-3xl border border-line bg-brand-50/70 p-8 md:p-10">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-brand-700">
                      <Droplets aria-hidden="true" className="h-4 w-4" />
                      Kamstrup flowIQ® Range
                    </span>
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink-mute">
                      FCRI Certified
                    </span>
                  </div>

                  <p className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                    One ultrasonic meter range from single apartments to DN300 mains.
                  </p>

                  <div className="mt-8 grid gap-3.5">
                    {WATER_METER_MODELS.map(model => (
                      <Link
                        key={model.id}
                        to={`/products/smart-water-meters#${model.id}`}
                        className={`group flex items-center justify-between gap-4 rounded-2xl border border-brand-200/80 bg-white p-5 transition-colors hover:border-brand-500 focus-visible:outline-none ${light.focusRing}`}
                      >
                        <div>
                          <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand-600">
                            {model.manufacturer} · {model.certifications}
                          </p>
                          <p className="mt-1.5 text-lg font-semibold tracking-tight text-ink group-hover:text-brand-600">
                            {model.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                            {model.highlightLabel}
                          </p>
                        </div>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-ink-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-brand-200/70 pt-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-brand-600">0.9 l/h</p>
                      <p className="mt-1 text-xs text-ink-mute">Min start flow</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-brand-600">20 yrs</p>
                      <p className="mt-1 text-xs text-ink-mute">Battery life</p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold tracking-tight text-brand-600">IP68</p>
                      <p className="mt-1 text-xs text-ink-mute">MID certified</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Band>

    <Band tone="wash" size="md">
      <Reveal>
        <BandHeader
          eyebrow="Ongoing additions"
          title="More connected products on the way."
          lede="This catalog grows continuously as VDOIT brings new IoT, smart utility, and enterprise AI-hardware products from pilot to commercial deployment."
        />
      </Reveal>

      <RevealGroup stagger={0.05} className="mt-12 grid gap-8 md:grid-cols-3">
        {[
          {
            label: '01 · Available now',
            title: 'Smart Water Meters',
            detail:
              'Ultrasonic sub-metering and bulk-line telemetry with Kamstrup hardware and Dropwise certified installation.',
            to: '/products/smart-water-meters',
          },
          {
            label: '02 · Expanding pipeline',
            title: 'Smart Infrastructure & Telemetry',
            detail:
              'Additional sensor-driven utility monitoring and AI anomaly-detection modules are being onboarded into the catalog.',
          },
          {
            label: '03 · Custom rollouts',
            title: 'Need a tailored deployment?',
            detail:
              'Work directly with our engineering team to scope hardware integration, analytics dashboards, or multi-site rollouts.',
            to: '/contact',
          },
        ].map(card => (
          <RevealItem key={card.title}>
            <div className="flex h-full flex-col border-t border-brand-200 pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-mute">
                {card.label}
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{card.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{card.detail}</p>
              {card.to && (
                <Link
                  to={card.to}
                  className={`mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-brand-600 hover:text-brand-700 focus-visible:outline-none ${TONE.wash.focusRing}`}
                >
                  {card.to === '/contact' ? 'Talk to our team' : 'View specifications'}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Band>
  </>
);
