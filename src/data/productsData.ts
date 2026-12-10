import type {
  DeploymentStep,
  FaqItem,
  ProductCatalogItem,
  TelemetryPreviewItem,
  UltrasonicComparisonRow,
  WaterMeterModel,
} from '../types';

/**
 * Commercial product lines under the top-level `Products` menu.
 * Add new entries here as VDOIT expands its product portfolio.
 */
export const PRODUCT_CATALOG: ProductCatalogItem[] = [
  {
    id: 'smart-water-meters',
    slug: 'smart-water-meters',
    title: 'Smart Water Meters',
    category: 'Smart Infrastructure & IoT',
    badge: 'Smart Ultrasonic Metering',
    tagline:
      'Every Drop Counts. Every Reading Matters. Smart ultrasonic water metering for industry, buildings and utilities.',
    summary:
      'Powered by Kamstrup solid-state ultrasonic meter hardware and deployed end-to-end with Dropwise as our certified Installation Partner — giving homes, residential societies, commercial campuses, industries, and utilities live flow visibility and early leak detection.',
    highlights: [
      'Kamstrup flowIQ® 2101, 2200, 3200 & 4200 ultrasonic meters (MID & IP68)',
      'Dropwise — Certified Installation Partner (ISO/EN standards & FCRI Certified)',
      'Live web & mobile analytics dashboard with leak, burst, dry, reverse-flow & tamper alarms',
      'No moving parts, start flow as low as 0.9 l/h, and up to 20 years of battery life',
    ],
    partnerLabel: 'Dropwise — Installation Partner',
    manufacturerLabel: 'Kamstrup (Denmark)',
    status: 'available',
  },
];

export const SMART_WATER_HERO = {
  eyebrow: 'Smart Water Meter',
  title: 'Every Drop Counts. Every Reading Matters.',
  lede:
    'Smart ultrasonic water metering and connected analytics for homes, businesses, industries, and utilities — built on Danish Kamstrup flowIQ® precision and deployed with Dropwise as our Installation Partner.',
  problemEyebrow: 'The problem',
  problemTitle: "Water Is Flowing. But Do You Know Where It's Going?",
  problemQuestions: [
    'How much water does your facility consume?',
    'When does usage spike unexpectedly?',
    'Could a hidden leak be going unnoticed?',
  ],
};

export const KAMSTRUP_INFO = {
  name: 'Kamstrup',
  origin: 'Founded in 1946 in Denmark · Ultrasonic Pioneer Since 1991',
  summary:
    'Founded in 1946 by Olaf Kamstrup in Denmark, Kamstrup is a world-leading manufacturer of intelligent energy and water metering solutions. Having pioneered ultrasonic measuring technology in 1991, Kamstrup serves utilities and properties in over 90 countries with hermetically sealed (IP68), MID-certified solid-state smart water meters engineered for decades of maintenance-free accuracy and built-in acoustic leak detection.',
  highlights: [
    'Global leader in ultrasonic metering across 90+ countries',
    'MID-certified and IP68 vacuum-sealed against moisture and condensation',
    'Solid-state acoustic & transit-time sensing with zero mechanical wear',
  ],
};

export const DROPWISE_PARTNER = {
  name: 'Dropwise',
  role: 'Installation Partner',
  tagline: 'Predict | Preserve | Prevent',
  logoSrc: '/images/partners/dropwise-logo.svg',
  certification: 'FCRI Certified (Flow Calibration-India)',
  website: 'https://www.dropwiseindia.com',
  email: 'sales@dropwiseindia.com',
  phones: ['+91 8800665460', '+91 9871706999'],
  address: 'Office Belleza 43, Emaar Marbella, Sec-66, Gurugram, Haryana 122011',
  summary:
    'At Dropwise, we believe water is one resource worth protecting. As VDOIT’s dedicated Smart Water Meter Installation Partner, Dropwise delivers end-to-end site inspections, piping audits, ISO/EN-compliant meter installations, FCRI-calibrated metering deployment, and SLA-backed post-sales support.',
};

export const ULTRASONIC_ADVANTAGES = {
  eyebrow: 'Why ultrasonic?',
  title: 'No Moving Parts. Nothing to Wear Out.',
  description:
    'Mechanical meters wear down with use. Ultrasonic meters measure flow using sound waves, so there are no moving parts to wear out — helping maintain consistent accuracy throughout the meter’s lifespan.',
  keyPoints: [
    {
      title: 'Reads the smallest flows',
      detail: 'Start flow as low as 0.9 l/h, capturing slow drips and hidden leaks mechanical meters miss.',
    },
    {
      title: 'Digital data, not manual readings',
      detail: 'Automated remote reading via wM-Bus, linkIQ, LoRaWAN, or wired links replaces estimates and manual site visits.',
    },
    {
      title: 'Alarms that catch problems early',
      detail: 'Continuous monitoring triggers instant alerts for leaks, pipe bursts, dry pipes, reverse flow, and tampering.',
    },
  ],
  comparison: [
    {
      feature: 'Accuracy',
      mechanical: 'Can drift as parts wear',
      ultrasonic: 'Stable over the meter’s life',
    },
    {
      feature: 'Maintenance',
      mechanical: 'Frequent',
      ultrasonic: 'No moving parts',
    },
    {
      feature: 'Leak Checks',
      mechanical: 'Manual',
      ultrasonic: 'Alarms & continuous data',
    },
  ] satisfies UltrasonicComparisonRow[],
};

export const WATER_METER_MODELS: WaterMeterModel[] = [
  {
    id: 'flowiq-2101',
    name: 'flowIQ® 2101',
    manufacturer: 'Kamstrup',
    certifications: 'MID · IP68',
    summary:
      'Homes and residential metering. Ultrasonic, with no moving parts, leak, burst and tamper alarms, and up to 16 years of battery life.',
    bestFor: 'Homes, apartments & residential sub-metering',
    sizeAndFlow: 'G¾B / G1B · Q₃ 1.6 / 2.5 / 4.0 m³/h',
    rangeOrAccuracy: '±2% accuracy · Low start flow of 2.0–3.2 l/h',
    leakDetectionOrAlarms: 'Leak, burst, dry, reverse and tamper alarms',
    power: 'Battery life up to 16 years',
    dataProtocols: '868 MHz wireless M-Bus (C1, T1), drive-by or fixed network',
    highlightMetric: '16 yrs',
    highlightLabel: 'Battery life · Q₃ 1.6–4.0 m³/h',
  },
  {
    id: 'flowiq-2200',
    name: 'flowIQ® 2200',
    manufacturer: 'Kamstrup',
    certifications: 'MID · IP68',
    summary:
      'Homes and residential metering up to 10 m³/h, featuring built-in acoustic leak detection and long-life battery performance.',
    bestFor: 'Floor and tenant sub-meters',
    sizeAndFlow: 'DN20–DN25 · Q₃ 2.5–10 m³/h',
    rangeOrAccuracy: 'R100–R250 (MID approved up to R1000)',
    leakDetectionOrAlarms: 'Built-in acoustic leak detection, configurable leak & burst alarms',
    power: 'Battery life up to 16–20 years',
    dataProtocols: 'wM-Bus, linkIQ, LoRaWAN',
    highlightMetric: 'Acoustic',
    highlightLabel: 'Leak detection · Q₃ up to 10 m³/h',
  },
  {
    id: 'flowiq-3200',
    name: 'flowIQ® 3200',
    manufacturer: 'Kamstrup',
    certifications: 'MID · IP68',
    summary:
      'Multi-unit apartments, commercial premises, pump stations and well heads. Dynamic range up to R1000 with up to 20 years of battery life.',
    bestFor: 'Multi-unit apartments, commercial premises, pump stations & well heads',
    sizeAndFlow: '1½" (DN32) to DN100 · Q₃ 6.3–100 m³/h',
    rangeOrAccuracy: 'R160–R250 (approved up to R1000)',
    leakDetectionOrAlarms: 'Acoustic leak detection on threaded 1½" & 2" meters with intelligent alarms',
    power: 'Battery life up to 20 years',
    dataProtocols: 'Wireless M-Bus, linkIQ, wired M-Bus module',
    highlightMetric: 'R1000',
    highlightLabel: 'Dynamic range · Q₃ 6.3–100 m³/h',
  },
  {
    id: 'flowiq-4200',
    name: 'flowIQ® 4200',
    manufacturer: 'Kamstrup',
    certifications: 'MID · IP68',
    summary:
      'Commercial, industrial and district metering for DN125–DN300 mains. Engineered with 4 transducers, replaceable battery, and split flanges for easy fitting.',
    bestFor: 'Bulk inlet, campus main, industrial & district metering',
    sizeAndFlow: 'DN125–DN300 flanged · Q₃ 160–1,000 m³/h',
    rangeOrAccuracy: 'R250 (R630 option) · 4 ultrasonic transducers',
    leakDetectionOrAlarms: 'Split flanges for easy fitting · Continuous bulk-line telemetry & alarms',
    power: 'Replaceable battery, up to 20 years',
    dataProtocols: 'wM-Bus, linkIQ, wired link',
    highlightMetric: '1,000 m³/h',
    highlightLabel: '4 transducers · DN125–DN300',
  },
];

export const TELEMETRY_PREVIEWS: TelemetryPreviewItem[] = [
  {
    id: 'overview',
    eyebrow: 'Overview',
    title: 'The whole society on one screen',
    description:
      'Track total monthly consumption, daily averages, active meter fleet health, and top or bottom consumer zones in one unified web and mobile dashboard.',
    metricLabel: 'Monthly Usage',
    metricValue: '4,390 m³',
    statusTag: '182.9 m³ / day avg',
    sampleLog: 'Top & bottom consumers ranked live across towers and bulk inlets',
  },
  {
    id: 'leak',
    eyebrow: 'Live Alerts',
    title: 'A leak at 2:14 AM, flagged as it happens',
    description:
      'Continuous night-flow analytics spot non-zero flows immediately, pinpointing the exact tower, flat, and kitchen or utility line before wastage compounds.',
    metricLabel: 'Detected Unit',
    metricValue: 'Meter 71482206',
    statusTag: 'LEAK · 02:14 IST',
    sampleLog: 'Tower T05 · Flat 804 · Kitchen — Flow has not returned to zero since 02:14',
  },
  {
    id: 'burst',
    eyebrow: 'Burst Alarm',
    title: 'A burst pipe shows up as a sudden spike in flow',
    description:
      'When flow surges unexpectedly beyond normal thresholds, burst alarms fire automatically so facility teams can isolate the zone and prevent structural damage.',
    metricLabel: 'Flow — last 12 h',
    metricValue: '1,840 l/h',
    statusTag: 'BURST · 71482017',
    sampleLog: 'T02 · Flat 1103 · Bathroom — Sudden, very high flow typical of a broken pipe',
  },
  {
    id: 'tamper',
    eyebrow: 'Tamper Alarm',
    title: 'Interfering with a meter raises its own alarm',
    description:
      'Physical interference, dry-pipe events, or reverse-flow attempts trigger instant tamper notifications with timestamps and unit location.',
    metricLabel: 'Alert Time',
    metricValue: '22:40 IST',
    statusTag: 'TAMPER · 71481630',
    sampleLog: 'T07 · Flat 302 · Kitchen — Meter reported potential physical interference',
  },
];

export const DEPLOYMENT_WORKFLOW: DeploymentStep[] = [
  {
    step: 1,
    title: 'Site inspection',
    description: 'Audit of piping, flow and loss zones across residential towers, campuses, or industrial lines.',
  },
  {
    step: 2,
    title: 'Tailored solution',
    description: 'Right-sized Kamstrup flowIQ® meter selection, pipe sizing, and wireless or wired network design.',
  },
  {
    step: 3,
    title: 'Installation',
    description: 'Executed by Dropwise (Installation Partner) certified professionals following ISO/EN and FCRI standards.',
  },
  {
    step: 4,
    title: 'Analytics dashboard',
    description: 'Live consumption data, automated billing insights, and real-time leak, burst, and tamper alerts on web and mobile.',
  },
  {
    step: 5,
    title: 'Post-sales support',
    description: 'SLA-backed on-site service, calibration support, and proactive remote diagnostics.',
  },
];

export const SMART_WATER_FAQS: FaqItem[] = [
  {
    question: 'Why choose ultrasonic smart water meters over mechanical meters?',
    answer:
      'Mechanical meters rely on moving impellers or turbines that wear down over time, causing accuracy drift and missed low-flow leaks. Kamstrup ultrasonic smart water meters measure flow with sound waves and have no moving parts, maintaining stable accuracy for up to 16–20 years while catching start flows as low as 0.9 l/h.',
  },
  {
    question: 'Who handles installation and calibration for VDOIT Smart Water Meters?',
    answer:
      'Dropwise (www.dropwiseindia.com) is our dedicated Installation Partner. Dropwise handles on-site piping audits, meter sizing, ISO/EN-compliant installation, FCRI-certified flow calibration compliance, and SLA-backed post-sales maintenance.',
  },
  {
    question: 'Which Kamstrup flowIQ® models are available?',
    answer:
      'We supply the full Kamstrup flowIQ® range — flowIQ® 2101 (homes and apartments, Q3 1.6–4.0 m³/h), flowIQ® 2200 (floor and tenant sub-metering with acoustic leak detection, DN20–DN25), flowIQ® 3200 (multi-unit residential, commercial & pump stations, DN32–DN100), and flowIQ® 4200 (bulk inlets, industrial & district mains, DN125–DN300).',
  },
  {
    question: 'How does the analytics dashboard detect leaks, bursts, and tampering?',
    answer:
      'Meters transmit readings over 868 MHz wireless M-Bus, linkIQ, LoRaWAN, or wired M-Bus to the cloud dashboard. Continuous night-flow monitoring flags unresolved leaks (e.g. non-zero flow after 02:14 AM), sudden high-flow spikes trigger burst alarms, and acoustic or physical interference raises instant tamper alerts.',
  },
];
