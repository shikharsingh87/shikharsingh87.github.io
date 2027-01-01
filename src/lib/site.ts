import type { IconName, SectionName, Tag } from '@/data/types';

export const SITE = {
  name: 'Shikhar',
  fullName: 'Shikhar Singh',
  role: 'Platform Lead — AI Transformation, MarTech & Digital Growth',
  url: 'https://shikharsingh87.github.io',
  email: 'shikhar.singh87@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shikharsingh87/',
  github: 'https://github.com/shikharsingh87',
  headline: 'Shikhar Singh — Turning complex fintech ops into shipped AI & web systems.',
  subtitle:
    '14+ years leading digital platforms, MarTech growth, and 9 CTO-sponsored production AI systems across Jio Financial Services, HDFC Bank, ICICI Bank & Ogilvy.',
  description:
    'Shikhar Singh — AI Transformation & MarTech Leader in Mumbai (14+ yrs BFSI). 9 production AI systems, 500K–1M visits/mo, 1,600+ domains.',
  confidentiality: 'Details generalised where needed to protect confidential company data.',
  aboutPrimary:
    'AI transformation, MarTech, and digital platform leader with 14+ years across Jio Financial Services, HDFC Bank, ICICI Bank, and Ogilvy. I own both sides of digital growth: the campaign P&L and the web platforms, telemetry, and 9 production AI systems behind it — leading a 35+ person team and presenting directly to CEO and CTO leadership.',
  aboutSecondary:
    'MBA (Marketing, University of Mumbai) · BMS · Based in Mumbai, India.',
  location: 'Mumbai, India',
};

export const IMPACT_METRICS = [
  { target: 1600, suffix: '+', label: 'Domains Governed', display: '1,600+' },
  { target: 4800, suffix: '+', label: 'Hrs/Yr Saved (AI)', display: '4,800+' },
  { target: 15000, suffix: '+', label: 'Monthly Accounts', display: '15,000+' },
  { target: 40, suffix: 'M+', label: 'Campaign Reach/Mo', display: '40M+' },
];

export const PRESS_LINKS = [
  { tag: '500K–1M Visits/Mo', label: 'JioFinance Web Platform', action: 'Visit', href: 'https://www.jiofinance.in' },
  { tag: 'Group Footprint', label: 'JFS Digital Ecosystem', action: 'Read', href: 'https://www.jfs.in' },
  { tag: 'Open R&D · 2026', label: 'Applied AI Prototypes', action: 'GitHub', href: 'https://github.com/shikharsingh87' },
  { tag: '1,600+ Domains', label: 'Enterprise Web Governance', action: 'Case F', href: '/projects/domains/' },
  { tag: '9 AI Systems', label: 'CTO-Sponsored Production AI', action: 'Case A', href: '/projects/brn/' },
  { tag: '4,800+ Hrs/Yr', label: 'Generative Purchase Flow', action: 'Case B', href: '/projects/invoice/' },
  { tag: '100+ Users', label: 'Vertex AI Task Agent', action: 'Case C', href: '/projects/sheetbot/' },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
  image?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Applying Data Analytics in Marketing',
    issuer: 'Coursera',
    date: 'Jul 2024',
    credentialId: 'C6G2MSDXMJEH',
    url: 'https://coursera.org/verify/C6G2MSDXMJEH',
    image: '/certs/C6G2MSDXMJEH.jpg',
  },
  {
    title: 'Ask Questions to Make Data-Driven Decisions',
    issuer: 'Coursera',
    date: 'May 2024',
    credentialId: '27MTWB64ZPBH',
    url: 'https://coursera.org/verify/27MTWB64ZPBH',
    image: '/certs/27MTWB64ZPBH.jpg',
  },
  {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Coursera',
    date: 'Apr 2024',
    credentialId: '9B5L9Y5VY2AV',
    url: 'https://coursera.org/verify/9B5L9Y5VY2AV',
    image: '/certs/9B5L9Y5VY2AV.jpg',
  },
  {
    title: 'Generative AI with Large Language Models',
    issuer: 'Coursera',
    date: 'Jan 2024',
    credentialId: 'MGSRWG6LKZKQ',
    url: 'https://coursera.org/verify/MGSRWG6LKZKQ',
    image: '/certs/MGSRWG6LKZKQ.jpg',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Coursera',
    date: 'Aug 2023',
    credentialId: 'YNRPKWET9HGH',
    url: 'https://www.coursera.org/account/accomplishments/certificate/YNRPKWET9HGH',
    image: '/certs/YNRPKWET9HGH.jpg',
  },
  {
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Coursera',
    date: 'Aug 2023',
    credentialId: 'H2MKPH39VW9Y',
    url: 'https://www.coursera.org/account/accomplishments/certificate/H2MKPH39VW9Y',
    image: '/certs/H2MKPH39VW9Y.jpg',
  },
  {
    title: 'Artificial Intelligence in Marketing',
    issuer: 'Coursera',
    date: 'Apr 2023',
    credentialId: 'JX5KXPX59M59',
    url: 'https://www.coursera.org/account/accomplishments/certificate/JX5KXPX59M59',
    image: '/certs/JX5KXPX59M59.jpg',
  },
  {
    title: 'AI For Everyone',
    issuer: 'Coursera',
    date: 'Mar 2023',
    credentialId: '8YDT4QX25788',
    url: 'https://www.coursera.org/account/accomplishments/certificate/8YDT4QX25788',
    image: '/certs/8YDT4QX25788.jpg',
  },
  {
    title: 'Reports, Dashboards, and Customer Success in Salesforce',
    issuer: 'Coursera',
    date: 'Feb 2023',
    credentialId: 'PQFBLDMSJHPJ',
    url: 'https://www.coursera.org/account/accomplishments/certificate/PQFBLDMSJHPJ',
    image: '/certs/PQFBLDMSJHPJ.jpg',
  },
  {
    title: 'Introduction to Scrum Master Training',
    issuer: 'Coursera',
    date: 'Jan 2023',
    credentialId: '4GEUMZUF4T5Q',
    url: 'https://www.coursera.org/account/accomplishments/certificate/4GEUMZUF4T5Q',
    image: '/certs/4GEUMZUF4T5Q.jpg',
  },
  {
    title: 'IAB Digital Marketing and Media Foundations Certification',
    issuer: 'Pristine, Inc.',
    date: 'Jun 2017',
  },
];

export const EXPERIENCE = [
  {
    period: 'Apr 2025 – Present',
    city: 'Mumbai',
    company: 'Jio Finance Platform & Service Ltd',
    role: 'Platform Lead – Digital Platforms, Applied AI & MarTech',
    bullets: [
      'Lead 35+ website team (8 direct reports + partners); scaled jiofinance.in & jfs.in to 500K–1M visits/mo & 5K–10K leads/mo (up to 25% quarter on quarter).',
      'Built 9 CTO-sponsored production AI solutions: purchase request AI (4,800+ hrs/yr saved), Vertex AI task agent (100+ users), & HR filing (3,300 hrs saved).',
      'Own channel P&L, server-side GA4, brief-to-Figma AI, 1,600+ domains, SSL/email security; present to CEO & technology leadership.',
    ],
  },
  {
    period: 'Nov 2023 – Mar 2025',
    city: 'Mumbai',
    company: 'Jio Financial Services Ltd',
    role: 'Lead – Brand & Marketing Platforms',
    bullets: [
      'Managed INR 250M platform & INR 30M marketing yearly budgets (~AED 11.2M total).',
      'Set up the group web platform & MarTech foundation across product, engineering, and compliance.',
      'Connected CDP/CRM attribution journeys and led the AI platform vendor evaluation.',
    ],
  },
  {
    period: 'Sep 2022 – Oct 2023',
    city: 'India',
    company: 'Jio Insurance Broking Ltd',
    role: 'AGM – Digital Growth & Marketing Automation',
    bullets: [
      'Built an automated multi-stage remarketing funnel that increased insurance revenue by 11%.',
      'Achieved a 21% funnel conversion rate through customer segmentation and cohort analysis.',
      'Evaluated, selected, and launched marketing automation platforms with end-to-end ROI tracking.',
    ],
  },
  {
    period: 'Mar 2021 – Sep 2022',
    city: 'Mumbai',
    company: 'HDFC Bank',
    role: 'Senior Manager – Digital Acquisition',
    bullets: [
      'Scaled digital savings account opening from 0 to 15,000 accounts/mo, building an INR 6B (~AED 240M) portfolio.',
      'Improved onboarding conversion by 10% and portfolio revenue by 12%; cut customer attrition by 4%.',
      'Led 9 team members & agency partners; directed Adobe Analytics, CleverTap & Google Analytics integrations.',
    ],
  },
  {
    period: 'Apr 2019 – Feb 2021',
    city: 'Mumbai',
    company: 'ICICI Bank',
    role: 'Senior Product Manager – Digital Channel',
    bullets: [
      'Launched paperless card & personal loan journeys (800 cards issued & 250 loans disbursed daily).',
      'Built instant Personal Loan on Credit Card with one-click disbursement; grew digital cross-sell by 25% (team of 15).',
      'Directed digital offers to a pre-approved customer base worth INR 4.5B (~AED 180M), refreshed monthly.',
    ],
  },
  {
    period: 'Dec 2016 – Mar 2019',
    city: 'Mumbai',
    company: 'HDFC Bank',
    role: 'Manager – Marketing Campaigns',
    bullets: [
      'Led a 15-person team with an INR 80M/mo (~AED 3.2M) campaign budget, owning P&L & ROI across cards and accounts.',
      'Automated event-triggered campaigns reaching 40M customers/month across email, SMS, web, and mobile app.',
      'Increased account opening by 18%, account activation by 8%, and card activation by 4%.',
    ],
  },
  {
    period: 'Jul 2014 – Dec 2016',
    city: 'Mumbai',
    company: 'OgilvyOne Worldwide (WPP)',
    role: 'Group Account Manager',
    bullets: [
      'Led a team of 4 delivering digital & social media campaigns for ICICI Bank, Cadbury 5 Star, Abbott, and MP Tourism.',
      'Owned client strategy, creative coordination, and digital campaign performance.',
    ],
  },
  {
    period: 'Jan 2012 – Jul 2014',
    city: 'Mumbai',
    company: 'Social Wavelength (WPP)',
    role: 'Assistant Manager – Account Management',
    bullets: [
      'Managed 6 client accounts, advertising budgets, media rates, and a cross-functional team of 25.',
    ],
  },
];

export const BUILD_STEPS = [
  {
    step: '01 · Frame',
    body: 'Strip the operational bottleneck down to rules, audit controls (RBAC/SSO), and latency before touching tooling.',
  },
  {
    step: '02 · Ship',
    body: 'Build CTO-grade workflows on Vertex AI, Cloud Run, and MarTech APIs — judged by hours saved and daily adoption.',
  },
  {
    step: '03 · Scale',
    body: 'Wire server-side GA4, GTM, and clickstream telemetry so funnel ROI and operational SLAs stay measurable.',
  },
];

export const TOOLKIT = [
  {
    title: 'AI & Automation',
    items: ['Vertex AI / Gemini', 'Agentic AI', 'LLM Strategy & Governance', 'n8n & Make.com', 'Apps Script', 'Playwright', 'RBAC / SSO / Audit Trails'],
  },
  {
    title: 'MarTech, Data & Analytics',
    items: ['GA4 (Server-side)', 'Google Tag Manager', 'Adobe Analytics', 'Microsoft Clarity', 'Salesforce & CleverTap', 'FirstHive CDP & ZineOne', 'Looker Studio, Power BI, SQL & Python'],
  },
  {
    title: 'Cloud, Delivery & Scale',
    items: ['Google Cloud Run', 'Firestore', 'Azure DevOps (ADO)', '1,600+ Domain Governance', 'Budget & P&L Ownership', 'UAT, BRD & Vendor Ops'],
  },
];

export const RECRUITER_FAQS = [
  {
    q: 'What roles and leadership scope is Shikhar Singh focused on?',
    a: 'AI Transformation & Automation and MarTech & Digital Growth leadership roles. Based in Mumbai, India, with 14+ years across BFSI and enterprise digital platforms.',
  },
  {
    q: 'What production AI & automation systems has he shipped?',
    a: 'Designed and built 9 CTO-sponsored production AI and automation solutions at Jio Financial Services — including a Vertex AI / Gemini task agent used daily by 100+ staff, a generative AI purchase-request workflow saving 4,800+ hours/year (~2.5 FTEs), a regulatory complaints platform with SSO/RBAC/audit trails, and automated HR filing saving ~3,300 hours.',
  },
  {
    q: 'What BFSI, fintech, and MarTech scale has he managed?',
    a: '14+ years across Jio Financial Services, HDFC Bank, ICICI Bank, and Ogilvy (WPP). Built jiofinance.in and jfs.in to 500K–1M monthly visits and 5K–10K monthly leads, governed 1,600+ domains, managed INR 250M+ (~AED 11.2M) yearly platform/marketing budgets, scaled HDFC digital savings to 15,000 accounts/month (INR 6B / ~AED 240M portfolio), and automated campaigns reaching 40M customers/month.',
  },
  {
    q: 'What is his core technology, MarTech, and AI governance stack?',
    a: 'Google Cloud (Vertex AI, Gemini, Cloud Run, Firestore), Agentic AI, n8n, Make.com, Apps Script, Playwright, Azure DevOps, Server-side GA4, GTM, Adobe Analytics, Microsoft Clarity, Salesforce, CleverTap, FirstHive CDP, Looker Studio, Power BI, SQL, Python, plus enterprise controls (RBAC, SSO, audit logging).',
  },
];

export const SECTIONS: SectionName[] = [
  'Applied AI automations',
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
