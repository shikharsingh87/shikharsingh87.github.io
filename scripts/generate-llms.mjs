// Generates public/llms.txt and public/llms-full.txt from typed site & project data.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

function loadTsModule(relPath) {
  const full = path.resolve(relPath);
  const src = fs.readFileSync(full, 'utf8');
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const mod = { exports: {} };
  const fn = new Function('exports', 'module', 'require', outputText);
  fn(mod.exports, mod, () => ({}));
  return mod.exports;
}

const { SITE, PRINCIPLES, TICKER, EXPERIENCE, CERTIFICATIONS, TOOLKIT, RECRUITER_FAQS } = loadTsModule('src/lib/site.ts');
const { projects } = loadTsModule('src/data/projects.ts');

const baseUrl = SITE.url.replace(/\/$/, '');

const llmsLines = [
  `# ${SITE.fullName} — Portfolio 2026`,
  '',
  `> ${SITE.headline}`,
  '',
  `- **Name:** ${SITE.fullName}`,
  `- **Role:** ${SITE.role}`,
  `- **Target Roles:** Head of AI Transformation & Automation | Head of MarTech & Digital Growth`,
  `- **Target Locations:** Dubai & Abu Dhabi, UAE (Open to relocating, 30-day notice) | Mumbai, India`,
  `- **Canonical URL:** ${baseUrl}/`,
  `- **Email:** ${SITE.email}`,
  `- **LinkedIn:** ${SITE.linkedin}`,
  `- **GitHub:** ${SITE.github}`,
  `- **Core Stack:** ${TICKER.join(', ')}`,
  '',
  '## About',
  `${SITE.aboutPrimary} ${SITE.aboutSecondary}`,
  '',
  '## Experience',
  ...EXPERIENCE.map((e) => `- **${e.company}** (${e.period}, ${e.city}) — ${e.role}: ${e.bullets.join(' ')}`),
  '',
  '## Certifications',
  ...CERTIFICATIONS.map((c) => `- ${c}`),
  '',
  '## Toolkit',
  ...TOOLKIT.map((t) => `- **${t.title}:** ${t.items.join(', ')}`),
  '',
  '## Executive FAQ',
  ...RECRUITER_FAQS.flatMap((f) => [`- **${f.q}**`, `  ${f.a}`]),
  '',
  '## Engineering Principles',
  ...PRINCIPLES.map((p) => `- **${p.n}. ${p.title}:** ${p.body}`),
  '',
  `## Projects (${projects.length})`,
  ...projects.map(
    (p) => `- [${p.title}](${baseUrl}/projects/${p.slug}/) (${p.status} · ${p.section}): ${p.outcome}`
  ),
  '',
  '## Full Case Study Digest',
  `- [llms-full.txt](${baseUrl}/llms-full.txt)`,
  '',
  `_${SITE.confidentiality}_`,
  '',
];

const llmsFullLines = [
  ...llmsLines.slice(0, -3),
  '',
  '---',
  '',
  '## Detailed Case Studies',
  '',
  ...projects.flatMap((p, idx) => [
    `### ${idx + 1}. ${p.title} (${p.status})`,
    `- **URL:** ${baseUrl}/projects/${p.slug}/`,
    `- **Category:** ${p.section}`,
    `- **Tags:** ${p.tags.join(', ')}`,
    `- **Outcome:** ${p.outcome}`,
    `- **Problem:** ${p.problem}`,
    `- **Solution:** ${p.built}`,
    `- **Capabilities:** ${p.capabilities.join(' | ')}`,
    `- **Stack:** ${p.stack.map((s) => `${s.component} (${s.role})`).join('; ')}`,
    `- **Business Impact:** ${p.businessImpact.join(' | ')}`,
    `- **Engineering Highlights:** ${p.engineeringHighlights.join(' | ')}`,
    `- **Skills:** ${p.skills.join(', ')}`,
    '',
  ]),
  `_${SITE.confidentiality}_`,
  '',
];

fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/llms.txt', llmsLines.join('\n'), 'utf8');
fs.writeFileSync('public/llms-full.txt', llmsFullLines.join('\n'), 'utf8');
console.log(`Generated public/llms.txt and public/llms-full.txt (${projects.length} projects).`);
