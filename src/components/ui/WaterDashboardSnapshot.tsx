import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BellRing,
  Droplets,
  Gauge,
  LayoutDashboard,
  Search,
  ShieldAlert,
} from 'lucide-react';
import type { TelemetryPreviewItem } from '../../types';
import { TONE } from '../../lib/tone';

type DashboardTabId = TelemetryPreviewItem['id'];

interface WaterDashboardSnapshotProps {
  activeTab?: DashboardTabId;
  onTabChange?: (tab: DashboardTabId) => void;
}

const TABS: Array<{
  id: DashboardTabId;
  label: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}> = [
  { id: 'overview', label: 'Society Overview', icon: LayoutDashboard },
  { id: 'leak', label: 'Live Leak Alert', badge: '02:14 IST', icon: Droplets },
  { id: 'burst', label: 'Burst Alarm', badge: '1,840 l/h', icon: BellRing },
  { id: 'tamper', label: 'Tamper Alarm', badge: '22:40 IST', icon: ShieldAlert },
];

const MONTHLY_BARS = [
  { month: 'May', value: 58 },
  { month: 'Jun', value: 64 },
  { month: 'Jul', value: 61 },
  { month: 'Aug', value: 72 },
  { month: 'Sep', value: 68 },
  { month: 'Oct', value: 84 },
];

const TOP_CONSUMERS = [
  { unit: 'T05 · Flat 1104', usage: '46.2 m³' },
  { unit: 'T03 · Flat 601', usage: '41.8 m³' },
  { unit: 'T02 · Flat 904', usage: '38.4 m³' },
  { unit: 'T01 · Flat 402', usage: '35.9 m³' },
  { unit: 'T04 · Flat 708', usage: '34.1 m³' },
];

const BOTTOM_CONSUMERS = [
  { unit: 'T01 · Flat 103', usage: '4.1 m³' },
  { unit: 'T06 · Flat 205', usage: '5.3 m³' },
  { unit: 'T02 · Flat 304', usage: '6.0 m³' },
  { unit: 'T04 · Flat 502', usage: '6.8 m³' },
  { unit: 'T03 · Flat 109', usage: '7.4 m³' },
];

const ALARM_ROWS = [
  { id: '71482206', type: 'Leak', unit: 'T05 · Flat 804 · Kitchen', time: '02:14 IST', tab: 'leak' as const },
  { id: '71482017', type: 'Burst', unit: 'T02 · Flat 1103 · Bathroom', time: '11:52 IST', tab: 'burst' as const },
  { id: '71481630', type: 'Tamper', unit: 'T07 · Flat 302 · Kitchen', time: '22:40 IST', tab: 'tamper' as const },
  { id: '71481904', type: 'Leak', unit: 'T01 · Flat 605 · Utility', time: '04:05 IST', tab: 'leak' as const },
];

/**
 * Interactive snapshot of the smart water analytics & audit dashboard,
 * modelled on the four telemetry screens in the Dropwise/Kamstrup brochure
 * and styled in VDOIT's light editorial palette.
 */
export const WaterDashboardSnapshot: React.FC<WaterDashboardSnapshotProps> = ({
  activeTab: controlledTab,
  onTabChange,
}) => {
  const [internalTab, setInternalTab] = useState<DashboardTabId>('overview');
  const activeTab = controlledTab ?? internalTab;

  const setTab = (tab: DashboardTabId) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  return (
    <div className="rounded-3xl border border-brand-200/80 bg-white shadow-sm overflow-hidden">
      {/* Window chrome + audit view switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-brand-50/50 px-5 py-4 md:px-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-brand-600" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
            Water Audit &amp; Telemetry Console
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Dashboard audit views"
          className="flex flex-wrap gap-2"
        >
          {TABS.map(tab => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none ${TONE.light.focusRing} ${
                  selected
                    ? 'bg-brand-600 text-white'
                    : 'border border-line bg-white text-ink-soft hover:border-brand-300 hover:text-ink'
                }`}
              >
                <Icon aria-hidden={true} className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`hidden font-mono text-[11px] sm:inline ${
                      selected ? 'text-brand-100' : 'text-ink-mute'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main console layout: sidebar + workspace */}
      <div className="grid lg:grid-cols-[210px_1fr]">
        {/* Left console sidebar */}
        <aside className="hidden border-r border-line bg-brand-50/30 p-5 lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="px-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Audit Modules
            </p>
            <nav aria-label="Console modules" className="mt-3 space-y-1">
              {[
                { label: 'Overview', tab: 'overview' as const, icon: LayoutDashboard },
                { label: 'Consumption', tab: 'overview' as const, icon: Activity },
                { label: 'Live Leak Audit', tab: 'leak' as const, icon: Droplets },
                { label: 'Burst Alarms', tab: 'burst' as const, icon: BellRing },
                { label: 'Tamper Audit', tab: 'tamper' as const, icon: ShieldAlert },
                { label: 'Meter Fleet', tab: 'overview' as const, icon: Gauge },
              ].map(item => {
                const Icon = item.icon;
                const isActive =
                  (item.label === 'Overview' && activeTab === 'overview') ||
                  (item.label === 'Live Leak Audit' && activeTab === 'leak') ||
                  (item.label === 'Burst Alarms' && activeTab === 'burst') ||
                  (item.label === 'Tamper Audit' && activeTab === 'tamper');

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setTab(item.tab)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none ${TONE.light.focusRing} ${
                      isActive
                        ? 'bg-brand-600 text-white'
                        : 'text-ink-soft hover:bg-brand-50 hover:text-ink'
                    }`}
                  >
                    <Icon aria-hidden={true} className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="rounded-2xl border border-line bg-white p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute">
              Gateway Status
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-ink">GW-C-T05-06-roof</p>
            <p className="mt-1 text-[11px] text-ink-soft">868 MHz wM-Bus · Online</p>
          </div>
        </aside>

        {/* Right workspace canvas */}
        <div className="p-5 md:p-7">
          {/* Mock search + status header inside console */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div className="flex items-center gap-2 rounded-full border border-line bg-brand-50/40 px-3.5 py-1.5 text-xs text-ink-mute">
              <Search aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Search meter ID, tower, or flat...</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-soft">
              <span className="font-mono">Society Audit · Live Telemetry</span>
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-700">
                24/7 Continuous
              </span>
            </div>
          </div>

          {/* VIEW 1 & 2: OVERVIEW + LIVE LEAK OVERLAY */}
          {(activeTab === 'overview' || activeTab === 'leak') && (
            <div className="mt-6 space-y-6">
              {/* Top 4 KPI cards */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl border border-line bg-brand-50/40 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute">
                    Monthly Usage
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink tabular-nums">
                    4,390 m³
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-brand-50/40 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute">
                    Daily Average
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold tracking-tight text-brand-600 tabular-nums">
                    182.9 m³
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-brand-50/40 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute">
                    Active Leaks
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold tracking-tight text-amber-600 tabular-nums">
                    5
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-brand-50/40 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-mute">
                    Burst / Tamper
                  </p>
                  <p className="mt-1.5 text-2xl font-semibold tracking-tight text-rose-600 tabular-nums">
                    2
                  </p>
                </div>
              </div>

              {/* Monthly Consumption Bar Chart + Live Leak / Summary Card */}
              <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
                <div className="rounded-2xl border border-line p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-ink">Monthly Consumption</p>
                    <span className="font-mono text-xs text-ink-mute">m³ · All Towers</span>
                  </div>

                  <div className="mt-6 flex h-36 items-end gap-3 sm:gap-5">
                    {MONTHLY_BARS.map(bar => (
                      <div key={bar.month} className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex h-28 w-full items-end rounded-lg bg-brand-50/70 p-1">
                          <div
                            className="w-full rounded-md bg-brand-600 transition-all"
                            style={{ height: `${bar.value}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-ink-mute">{bar.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {activeTab === 'leak' ? (
                  <div className="flex flex-col justify-between rounded-2xl border-2 border-rose-300 bg-rose-50/50 p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                          <AlertTriangle aria-hidden="true" className="h-3 w-3" />
                          LEAK · meter 71482206
                        </span>
                        <span className="font-mono text-xs text-rose-700">02:14 IST</span>
                      </div>
                      <p className="mt-3 text-base font-semibold text-ink">
                        Tower T05 · Flat 804 · Kitchen
                      </p>
                      <p className="mt-1 font-mono text-xs text-ink-soft">
                        02:14 IST · heard by GW-C-T05-06-roof
                      </p>
                    </div>

                    {/* Non-zero night-flow SVG trace */}
                    <div className="my-4 rounded-xl border border-rose-200 bg-white p-3">
                      <svg viewBox="0 0 220 52" className="h-12 w-full" aria-hidden="true">
                        <line x1="0" y1="44" x2="220" y2="44" stroke="#e8e6f0" strokeWidth="1" strokeDasharray="3 3" />
                        <path
                          d="M0 32 L30 28 L60 31 L90 22 L120 27 L150 24 L180 26 L220 25"
                          fill="none"
                          stroke="#e11d48"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <p className="mt-1 text-xs font-medium text-rose-700">
                        Flow has not returned to zero since 02:14
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between rounded-2xl border border-line bg-brand-50/50 p-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-mute">
                        Audit Snapshot
                      </p>
                      <p className="mt-2 text-lg font-semibold text-ink">
                        Zero-blind-spot society metering
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                        Reconcile bulk inlet supply against apartment sub-meters to locate piping
                        loss zones automatically.
                      </p>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-brand-200/70 pt-4">
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-ink-mute">Monthly Usage</span>
                        <span className="font-mono font-semibold text-ink">4,390 m³</span>
                      </div>
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-ink-mute">Daily Average</span>
                        <span className="font-mono font-semibold text-brand-600">182.9 m³</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab('leak')}
                        className={`mt-2 w-full rounded-full border border-brand-200 bg-white px-3 py-1.5 text-xs font-medium text-brand-700 transition-colors hover:border-brand-400 focus-visible:outline-none ${TONE.light.focusRing}`}
                      >
                        Inspect 02:14 AM Leak Flag →
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Top 5 & Bottom 5 Consumers Audit Tables */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-line p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">
                    Top 5 Consumers
                  </p>
                  <ul className="mt-3 divide-y divide-line text-xs">
                    {TOP_CONSUMERS.map(row => (
                      <li key={row.unit} className="flex items-center justify-between py-2">
                        <span className="font-mono text-ink">{row.unit}</span>
                        <span className="font-mono font-semibold text-brand-600">{row.usage}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-line p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">
                    Bottom 5 Consumers
                  </p>
                  <ul className="mt-3 divide-y divide-line text-xs">
                    {BOTTOM_CONSUMERS.map(row => (
                      <li key={row.unit} className="flex items-center justify-between py-2">
                        <span className="font-mono text-ink">{row.unit}</span>
                        <span className="font-mono font-medium text-ink-soft">{row.usage}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 3 & 4: BURST ALARM & TAMPER ALARM */}
          {(activeTab === 'burst' || activeTab === 'tamper') && (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
              {/* Alarms ledger */}
              <div className="rounded-2xl border border-line p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">Exception Alarms Ledger</p>
                  <div className="flex gap-2 font-mono text-[11px]">
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-brand-700">
                      5 Leak
                    </span>
                    <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-rose-700">
                      2 Burst
                    </span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-800">
                      1 Tamper
                    </span>
                  </div>
                </div>

                <div className="mt-4 divide-y divide-line">
                  {ALARM_ROWS.map(row => {
                    const isFocused =
                      (activeTab === 'burst' && row.type === 'Burst') ||
                      (activeTab === 'tamper' && row.type === 'Tamper');

                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => setTab(row.tab)}
                        className={`flex w-full items-center justify-between gap-3 py-3 text-left text-xs transition-colors focus-visible:outline-none ${TONE.light.focusRing} ${
                          isFocused ? 'bg-brand-50/70 px-2.5 rounded-lg' : 'hover:bg-brand-50/40'
                        }`}
                      >
                        <div>
                          <span className="font-mono font-semibold text-ink">{row.id}</span>
                          <span className="ml-2 rounded-full border border-line bg-white px-2 py-0.5 text-[11px] font-medium text-ink">
                            {row.type}
                          </span>
                          <p className="mt-1 text-ink-soft">{row.unit}</p>
                        </div>
                        <span className="shrink-0 font-mono text-ink-mute">{row.time}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail panel */}
              {activeTab === 'burst' ? (
                <div className="flex flex-col justify-between rounded-2xl border-2 border-rose-300 bg-rose-50/40 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white">
                        <BellRing aria-hidden="true" className="h-3.5 w-3.5" />
                        Burst Alarm
                      </span>
                      <span className="font-mono text-xs text-rose-700">Meter 71482017</span>
                    </div>

                    <p className="mt-4 text-sm text-ink">
                      The meter reported a sudden, very high flow, typical of a broken pipe.
                    </p>

                    <div className="mt-4 rounded-xl border border-rose-200 bg-white p-4">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-medium text-ink-mute">Flow - last 12 h</span>
                        <span className="text-2xl font-semibold tracking-tight text-rose-600 tabular-nums">
                          1,840 l/h
                        </span>
                      </div>
                      <svg viewBox="0 0 240 68" className="mt-3 h-16 w-full" aria-hidden="true">
                        <path
                          d="M0 58 L35 56 L70 57 L105 55 L140 58 L175 56 L195 10 L215 16 L240 18"
                          fill="none"
                          stroke="#e11d48"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="195" cy="10" r="4" fill="#e11d48" />
                      </svg>
                      <p className="mt-1 font-mono text-[11px] text-ink-mute">
                        Spiked vs. usual peak for this flat: 420 l/h
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-rose-200/70 pt-4 text-xs">
                    <div>
                      <dt className="text-ink-mute">Location</dt>
                      <dd className="mt-0.5 font-medium text-ink">T02 · Flat 1103 · Bathroom</dd>
                    </div>
                    <div>
                      <dt className="text-ink-mute">Detected</dt>
                      <dd className="mt-0.5 font-mono font-medium text-ink">24 Oct · 11:52 IST</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <div className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-amber-50/40 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-semibold text-white">
                        <ShieldAlert aria-hidden="true" className="h-3.5 w-3.5" />
                        Tamper Alarm
                      </span>
                      <span className="font-mono text-xs text-amber-800">Meter 71481630</span>
                    </div>

                    <p className="mt-4 text-sm text-ink">
                      The meter reported that it may have been interfered with.
                    </p>

                    <div className="mt-4 rounded-xl border border-amber-200 bg-white p-4">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-medium text-ink-mute">Flow - last 12 h</span>
                        <span className="text-2xl font-semibold tracking-tight text-amber-700 tabular-nums">
                          22:40 IST
                        </span>
                      </div>
                      <svg viewBox="0 0 240 68" className="mt-3 h-16 w-full" aria-hidden="true">
                        <path
                          d="M0 44 Q35 28 70 40 T140 36 L165 56 L190 56 L215 24 L240 38"
                          fill="none"
                          stroke="#d97706"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="165" cy="56" r="4" fill="#d97706" />
                      </svg>
                      <p className="mt-1 font-mono text-[11px] text-ink-mute">
                        Flagged interference event · Readings continue
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-amber-200/70 pt-4 text-xs">
                    <div>
                      <dt className="text-ink-mute">Location</dt>
                      <dd className="mt-0.5 font-medium text-ink">T07 · Flat 302 · Kitchen</dd>
                    </div>
                    <div>
                      <dt className="text-ink-mute">Detected</dt>
                      <dd className="mt-0.5 font-mono font-medium text-ink">23 Oct · 22:40 IST</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
