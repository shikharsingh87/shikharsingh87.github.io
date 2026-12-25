import type { IconName, SectionName, Tag } from '@/data/types';

export const SITE = {
  name: 'Shikhar',
  fullName: 'Shikhar Singh',
  role: 'Applied AI & Digital Product Lead',
  url: 'https://shikharsingh87.github.io',
  email: 'shikharsingh87@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shikharsingh87/',
  github: 'https://github.com/shikharsingh87',
  headline: 'Shikhar Singh — Turning complex fintech ops into shipped AI & web systems.',
  subtitle: 'Digital Automation, Applied AI, and Product Delivery across high-traffic fintech platforms.',
  description:
    'Portfolio of Shikhar Singh, Applied AI & Digital Product Lead at Jio Financial Services. 12 Google Cloud, Vertex AI, Gemini, GA4/GTM, and automation case studies.',
  confidentiality: 'Details generalised where needed to protect confidential company data.',
  aboutPrimary:
    'I operate where product leadership, automation engineering, and applied AI meet. Over the past decade inside India’s largest financial institutions, I’ve focused on replacing brittle manual handoffs with fast, dependable web platforms and AI-assisted pipelines.',
  aboutSecondary:
    'Based in Mumbai and open to Dubai & senior leadership roles across Applied AI, Digital Automation, and Platform Delivery.',
  location: 'Mumbai, India',
};

export const IMPACT_METRICS = [
  { target: 1600, suffix: '+', label: 'Domains', display: '1,600+' },
  { target: 60, suffix: '%', label: 'Faster TAT', display: '60%' },
  { target: 12, suffix: '', label: 'Shipped Systems', display: '12' },
  { target: 3, suffix: '×', label: 'Delivery Scale', display: '3×' },
];

export const PRESS_LINKS = [
  { tag: 'Launch · 2025', label: 'JioFinance Web Platform', action: 'Visit', href: 'https://www.jiofinance.in' },
  { tag: 'Ecosystem · 2025', label: 'JFS Digital Footprint', action: 'Read', href: 'https://www.jfs.in' },
  { tag: 'Open R&D · 2026', label: 'Applied AI Prototypes', action: 'GitHub', href: 'https://github.com/shikharsingh87' },
];

export const CERTIFICATIONS = [
  'Google Cloud Generative AI Leader',
  'Google Analytics 4 (GA4) Certification',
  'Vertex AI Prompt Design & Orchestration',
  'Agile Product Delivery & Scrum Governance',
  'Google Tag Manager Advanced Implementation',
  'Applied AI & Agentic Automation Foundations',
];

export const EXPERIENCE = [
  {
    period: '2023 – Present',
    city: 'Mumbai',
    company: 'Jio Financial Services',
    role: 'Digital Automation & Platform Delivery',
    bullets: [
      'Steered web platform delivery and domain governance across 1,600+ domains including jiofinance.in.',
      'Architected unified GA4, GTM, and clickstream telemetry for cross-product funnel visibility.',
      'Delivered Applied AI & automation workflows cutting operational turnaround times by up to 60%.',
    ],
  },
  {
    period: '2019 – 2023',
    city: 'Mumbai',
    company: 'HDFC Bank',
    role: 'Digital Product & MarTech Ops',
    bullets: [
      'Led digital journey rollouts and partner integrations across high-volume retail banking funnels.',
      'Streamlined BRD/UAT governance and cross-team sprint coordination across engineering and ops.',
      'Standardized campaign tagging and attribution pipelines to improve conversion clarity.',
    ],
  },
  {
    period: '2016 – 2019',
    city: 'Mumbai',
    company: 'ICICI Bank',
    role: 'Digital Platforms & Analytics',
    bullets: [
      'Supported web platform modernization and customer acquisition journeys at enterprise scale.',
      'Built structured reporting dashboards connecting digital channel performance to business KPIs.',
      'Coordinated vendor releases and QA readiness for predictable production deployments.',
    ],
  },
];

export const BUILD_STEPS = [
  {
    step: '01 · Frame',
    body: 'Strip the operational bottleneck down to inputs, handoffs, and latency before touching tooling.',
  },
  {
    step: '02 · Ship',
    body: 'Build lean, observable workflows using AI orchestration, clean APIs, and disciplined telemetry.',
  },
  {
    step: '03 · Scale',
    body: 'Document the blueprint, wire GA4/clickstream tracking, and hand over systems teams can run smoothly.',
  },
];

export const TOOLKIT = [
  {
    title: 'AI & Automation',
    items: ['Vertex AI / Gemini', 'Agentic Workflows', 'n8n', 'Make.com', 'Prompt Pipelines', 'FastAPI', 'Local OCR'],
  },
  {
    title: 'Web, Data & Analytics',
    items: ['GA4', 'Google Tag Manager', 'Clickstream Analytics', 'Next.js / React', 'Payload CMS', 'Azure DevOps (ADO)'],
  },
  {
    title: 'Cloud, Delivery & Scale',
    items: ['Google Cloud Run', 'Firestore', 'Domain Architecture', 'Partner Integrations', 'Sprint Management', 'UAT & BRD Governance'],
  },
];

export const SECTIONS: SectionName[] = [
  'Veere automations',
  'Data and operations platforms',
  'Builder tools',
];

export const FILTERS: ('All' | Tag)[] = [
  'All',
  'Email-triggered',
  'Chat bots',
  'Dashboards',
  'Pipelines',
  'Monitoring',
  'Gemini-powered',
];

export const TICKER = [
  'Gemini 2.5 Flash', 'Vertex AI', 'Cloud Run', 'Apps Script', 'Firestore', 'Document AI',
  'Gemini Vision', 'Google Chat', 'Firebase', 'Playwright', 'GA4 & GTM', 'Sheets API',
];

export const PRINCIPLES: { n: string; icon: IconName; title: string; body: string; span: string }[] = [
  { n: '01', icon: 'mail', title: 'Email or chat as the front door', body: 'People start work where they already are, in an inbox or a chat space, not in a new tool.', span: 'md:col-span-4' },
  { n: '02', icon: 'brain', title: 'Gemini as the reasoning layer', body: 'The model reads, extracts and plans. Deterministic code does the exact work.', span: 'md:col-span-2' },
  { n: '03', icon: 'check', title: 'Humans approve before anything is final', body: 'Maker-checker loops keep a person accountable for every decision.', span: 'md:col-span-2' },
  { n: '04', icon: 'list', title: 'Everything is audit-logged', body: 'Every step lands in a log, so any number or action can be traced back to its source.', span: 'md:col-span-4' },
];
