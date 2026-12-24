import type { IconName, SectionName, Tag } from '@/data/types';

// Edit these before launch.
export const SITE = {
  name: 'Shikhar',
  fullName: 'Shikhar Singh',
  role: 'Website manager and digital automation engineer, JioFinance',
  url: 'https://shikharsingh87.github.io',
  email: '[YOUR EMAIL]',
  linkedin: 'https://www.linkedin.com/in/shikharsingh87/',
  github: 'https://github.com/shikharsingh87',
  headline: 'I turn manual business processes into AI-assisted automations, built on Google Cloud.',
  description:
    'AI and automation projects built on Google Cloud and Gemini: email-triggered workflows, chat bots, dashboards and monitoring.',
  confidentiality: 'Details generalised to protect confidential company data.',
  about:
    'I manage the website and app for JioFinance and build the automations around them: email-triggered workflows, chat bots, dashboards and monitoring, mostly on Google Cloud with Gemini as the reasoning layer. Every project keeps a human in the loop and an audit trail behind it.',
};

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
  'Gemini Vision', 'Google Chat', 'Firebase', 'Playwright', 'Secret Manager', 'Sheets API',
];

export const PRINCIPLES: { n: string; icon: IconName; title: string; body: string; span: string }[] = [
  { n: '01', icon: 'mail', title: 'Email or chat as the front door', body: 'People start work where they already are, in an inbox or a chat space, not in a new tool.', span: 'md:col-span-4' },
  { n: '02', icon: 'brain', title: 'Gemini as the reasoning layer', body: 'The model reads, extracts and plans. Deterministic code does the exact work.', span: 'md:col-span-2' },
  { n: '03', icon: 'check', title: 'Humans approve before anything is final', body: 'Maker-checker loops keep a person accountable for every decision.', span: 'md:col-span-2' },
  { n: '04', icon: 'list', title: 'Everything is audit-logged', body: 'Every step lands in a log, so any number or action can be traced back to its source.', span: 'md:col-span-4' },
];
