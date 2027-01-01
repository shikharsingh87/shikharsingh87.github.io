// Confidentiality guard. Runs before every build (npm run build) and fails on anything that looks
// like internal data in the project content. Add your own words to scripts/denylist.txt.
import fs from 'node:fs';

const files = ['src/data/projects.ts', 'src/lib/site.ts'];
const rules = [
  ['email address', /[\w.+-]+@[\w-]+\.[\w.-]+/g],
  ['URL', /https?:\/\/[^\s'"]+/g],
  ['GCP project id', /\b[a-z][a-z0-9]+-[a-z0-9]+-\d{6,}(?:-[a-z0-9]+)?\b/g],
  ['long id or key', /\b[A-Za-z0-9_-]{32,}\b/g],
];

let deny = [];
try {
  deny = fs
    .readFileSync('scripts/denylist.txt', 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
} catch {}

// Public profile links explicitly approved for src/lib/site.ts
const ALLOWED = new Set([
  'shikhar.singh87@gmail.com',
  'shikharsingh87@gmail.com',
  'https://www.linkedin.com/in/shikharsingh87/',
  'https://shikharsingh87.github.io',
  'https://github.com/shikharsingh87',
  'https://www.jiofinance.in',
  'https://www.jfs.in',
]);

let bad = 0;
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  for (const [name, re] of rules) {
    for (const m of text.matchAll(re)) {
      // The two launch placeholders are allowed until you replace them.
      if (m[0].startsWith('[YOUR')) continue;
      if (
        f === 'src/lib/site.ts' &&
        (ALLOWED.has(m[0]) ||
          m[0].startsWith('https://coursera.org/verify/') ||
          m[0].startsWith('https://www.coursera.org/account/accomplishments/certificate/'))
      ) {
        continue;
      }
      console.error(`${f}: ${name}: ${m[0]}`);
      bad++;
    }
  }
  for (const word of deny) {
    if (text.toLowerCase().includes(word.toLowerCase())) {
      console.error(`${f}: denylisted word: ${word}`);
      bad++;
    }
  }
}

if (bad) {
  console.error(`\nConfidentiality check failed with ${bad} finding(s).`);
  process.exit(1);
}
console.log('Confidentiality check passed.');
