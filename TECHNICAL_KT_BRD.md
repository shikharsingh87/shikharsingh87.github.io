# Technical Knowledge Transfer (KT) & Architecture BRD
**Project:** Shikhar AI & Automation Portfolio  
**Primary Canonical URL:** `https://shikharsingh87.github.io/`  
**Mirror / Secondary URL:** `https://shikhars.mooo.com/`  
**Firebase Default URL:** `https://shikhar-ai-portfolio.web.app/`  
**Repository:** `https://github.com/shikharsingh87/shikharsingh87.github.io` (Public, `main` branch)  
**Last Updated:** 2026-12-26 (Post-alignment & Bing SEO verification)  

---

## 1. Executive Summary & Why This Architecture Exists

This document captures the end-to-end architecture, domain/DNS setup, hosting decisions, SEO/AI-SEO implementation, and Google Tag Manager (GTM) + Google Analytics 4 (GA4) monitoring configuration for Shikhar's portfolio website.

### Key Architectural Decisions ("Why We Did What We Did")

| Decision | What We Chose | Why We Chose It |
| :--- | :--- | :--- |
| **Web Stack** | **Next.js 14.2.35** (App Router, `output: 'export'`, `trailingSlash: true`), React 18, TypeScript 5.5, Tailwind CSS 3.4 | Pure static HTML/CSS/JS export (`./out`). Gives instant CDN performance, full HTML for search/AI crawlers, zero server maintenance, and zero database cost. |
| **Hosting Platform (Primary)** | **GitHub Pages** (`shikharsingh87.github.io`) via GitHub Actions | Root URL (`/` without `/portfolio/` subpath), free HTTPS, automatic CI/CD deploy on every `git push` to `main`, stronger domain trust for SEO & AI search, and matches LinkedIn slug `/in/shikharsingh87/`. |
| **Hosting Platform (Mirror)** | **Firebase Hosting** (`shikhar-ai-portfolio`, **Spark free plan — \$0/month**) | Originally evaluated Cloud Run (`Dockerfile` + `nginx.conf`), which requires an active GCP billing account. Firebase Hosting Spark requires **no billing account / no credit card**, includes free SSL, and serves the exact same `./out` build. |
| **CLI Compatibility** | `npx -y firebase-tools@14.27.0` | Local machine runs Node `v20.10.0` on macOS 13. `firebase-tools@16+` requires Node `>=22`, whereas `14.27.0` supports Node `>=20.0.0`. |
| **Custom Domain (`shikhars.mooo.com`)** | **FreeDNS (`freedns.afraid.org`)** with `A` + `TXT` + `.well-known/acme-challenge/` | `shikhar.ext.io` remained `pending` approval, so we switched to `shikhars.mooo.com`. FreeDNS blocks `CNAME` and `_`-prefixed records (`_acme-challenge`) on shared dynamic DNS domains, so SSL verification was completed via Firebase's **Upload a file to existing site** method (`HTTP 200` on `199.36.158.100`). |
| **SEO Canonical Strategy** | Canonical URL set to `https://shikharsingh87.github.io/` on **both** sites | Prevents Google from treating `shikharsingh87.github.io` and `shikhars.mooo.com` as duplicate competing content, consolidating 100% of search authority onto `github.io`. |
| **Analytics & Tracking** | **Single GTM container (`GTM-NP8ZQSJH`)** + **Single GA4 property (`G-MKCZ3HC0RB`)** | Tracks both `github.io` and `shikhars.mooo.com` in one place while cleanly demarcating traffic and clicks via `site_platform` and `site_host`. |

---

## 2. Domains, Hosting & DNS Inventory

### 2.1 Live Endpoints
1. **`https://shikharsingh87.github.io/`** *(Primary Canonical)*
   - **Host:** GitHub Pages (GitHub Free plan — requires public repo)
   - **Deploy trigger:** `.github/workflows/deploy-pages.yml` on push to `main` or manual `workflow_dispatch`
   - **Build env variable:** `NEXT_PUBLIC_GTM_ID` stored in GitHub **Repo Settings → Secrets and variables → Actions → Variables**
2. **`https://shikhars.mooo.com/`** *(Mirror)*
   - **Host:** Firebase Hosting (Project ID: `shikhar-ai-portfolio`, Project Number: `399601542844`, Spark plan)
   - **SSL:** Google Trust Services (`WR3`), auto-renewed by Firebase
   - **Deploy env variable:** `.env.production.local` (`NEXT_PUBLIC_GTM_ID=GTM-NP8ZQSJH`, gitignored)
3. **`https://shikhar-ai-portfolio.web.app/`** & **`https://shikhar-ai-portfolio.firebaseapp.com/`**
   - Default Firebase Hosting URLs backed by the same deploy.

### 2.2 FreeDNS Records (`freedns.afraid.org`) for `shikhars.mooo.com`
Both records **must remain active**:

| Type | Hostname | Value | Purpose |
| :--- | :--- | :--- | :--- |
| `A` | `shikhars.mooo.com` | `199.36.158.100` | Points domain to Firebase Hosting edge |
| `TXT` | `shikhars.mooo.com` | `"hosting-site=shikhar-ai-portfolio"` | Firebase domain ownership verification (quotes required by FreeDNS) |

### 2.3 Critical Repo Preservation Rules
- **Keep `public/.well-known/acme-challenge/Xar3-D5gl1voJqt3KoHJlIBZT4woCySDH0cOb6DBZC3p5R1H55XFb-J8EWkvhhO6`:** Required for Firebase HTTP SSL verification / renewal.
- **Keep `firebase.json` `ignore` list explicit:** Do **not** re-add `"**/.*"` to `firebase.json`, or Firebase Hosting will ignore `.well-known/` on future deploys.
- **Keep `public/.nojekyll`:** Prevents GitHub Pages from running Jekyll and stripping `/_next/` static asset folders.

---

## 3. Application & Codebase Map

| File / Folder | Role |
| :--- | :--- |
| `src/lib/site.ts` | Central config: `SITE.name`, `SITE.fullName`, `SITE.role`, `SITE.url` (canonical), `SITE.email`, `SITE.linkedin`, `SITE.github`, `PRINCIPLES`, `TICKER`, `FILTERS`, `SECTIONS`. |
| `src/data/projects.ts` & `src/data/types.ts` | Typed array of all 12 AI/automation case studies (`banner`, `benpos`, `bizcard`, `brn`, `buildtest`, `complaints`, `domains`, `invoice`, `logfinder`, `paycc`, `sheetbot`, `siteint`). |
| `src/app/layout.tsx` | Root HTML, theme-no-flash script, `metadataBase`, canonical `/`, Open Graph & Twitter card metadata, `GtmNoScript`, `GtmScript`. |
| `src/app/page.tsx` | Landing page: hero dot-grid & glass stat cards, ticker, 4 engineering principles, `WorkGrid`, footer, `Person`/`WebSite`/`ProfilePage`/`ItemList` JSON-LD. |
| `src/app/projects/[slug]/page.tsx` | SSG case-study pages with breadcrumbs, `JourneyFlow`, `ArchitectureDiagram`, stack table, impact cards, `TechArticle` + `BreadcrumbList` JSON-LD, and prev/next navigation. |
| `src/components/SiteNav.tsx` | Floating glass navigation pill with desktop links, accessible mobile drawer (`aria-expanded`, `aria-controls`), and `ThemeToggle`. |
| `src/components/WorkGrid.tsx` | Tag filter pills with counts, live search bar, reset state, and tracked project cards. |
| `src/lib/analytics.ts` & `src/components/Analytics.tsx` | GTM loader (`afterInteractive`) + `pushEvent()` helper that injects `site_platform` and `site_host` into every `dataLayer` event. |
| `src/components/TrackedLink.tsx` & `src/components/JsonLd.tsx` | Client wrappers for tracked links in Server Components and Schema.org JSON-LD injection. |
| `src/app/sitemap.ts` & `src/app/robots.ts` | Static build-time generators for `/sitemap.xml` (13 routes) and `/robots.txt` (allowing Googlebot, Bingbot, GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended). |
| `src/app/opengraph-image.tsx` | Static `1200×630` branded PNG social preview card generated at build time. |
| `scripts/generate-llms.mjs` | Build-time script generating `public/llms.txt` and `public/llms-full.txt` from `site.ts` and `projects.ts`. |
| `scripts/check-content.mjs` & `scripts/denylist.txt` | Confidentiality guard run before every build; fails if emails, URLs, GCP project IDs, long keys, or denylisted terms appear outside `ALLOWED`. |
| `.github/workflows/deploy-pages.yml` | GitHub Actions CI/CD workflow (Node 20 → `npm ci` → `npm run build` → deploy `./out` to GitHub Pages). |
| `firebase.json` & `.firebaserc` | Firebase Hosting config (`public: "out"`, `trailingSlash: true`, immutable `/_next/static/**` cache headers, security headers) and default project `shikhar-ai-portfolio`. |

---

## 4. SEO & AI SEO (GEO) Implementation

### Live Verification Endpoints (`HTTP 200` on both domains)
- `/` (Home) & `/projects/<slug>/` (12 case studies)
- `/robots.txt`
- `/sitemap.xml`
- `/llms.txt` & `/llms-full.txt`
- `/opengraph-image`

### Search Engine & AI Search Status & Checklist
1. **Google Search Console:** Verified `https://shikharsingh87.github.io/`, submitted `https://shikharsingh87.github.io/sitemap.xml`, and requested indexing. Do **not** submit `mooo.com`'s sitemap separately.
2. **Bing Webmaster Tools (feeds ChatGPT Search / Copilot):** Verified `https://shikharsingh87.github.io/`, submitted `https://shikharsingh87.github.io/sitemap.xml` (`Success`, 13 URLs), Live URL test passed (`URL can be indexed by Bing`, `No SEO/GEO issues found` after tightening meta description to 140 chars), and `Request indexing` submitted.
3. **Entity & Privacy Consistency:** Keep `Shikhar Singh`, `AI Transformation and MarTech Leader`, `Mumbai, India`, `shikhar.singh87@gmail.com` (visible `mailto:` + `Copy Email` in footer), `https://shikharsingh87.github.io/`, and `https://www.linkedin.com/in/shikharsingh87/` aligned across the portfolio, GitHub profile (`github.com/shikharsingh87`), and LinkedIn. Keep relocation/30-day notice wording strictly in CVs, job portals, and LinkedIn Recruiter-only settings—never on the public site.

---

## 5. GTM & GA4 Setup and Monitoring Guide

### 5.1 Identifiers & Container Details
- **GTM Account:** `Shikhar Portfolio` (Account ID: `6440527667`)
- **GTM Container:** `shikharsingh87.github.io` (Container ID: `329469260`, Public ID: **`GTM-NP8ZQSJH`**)
- **Live GTM Version:** **Version 5 — `Portfolio 2026 - Outbound Redirect Bridges`** (see [docs/ANALYTICS_REGISTRY.md](docs/ANALYTICS_REGISTRY.md) for the full variable, trigger, and event taxonomy)
- **GA4 Account:** `Shikhar Portfolio` (Account ID: `421919839`)
- **GA4 Property:** `Shikhar AI Portfolio` (Property ID: `571535061`)
- **GA4 Web Data Stream:** `Shikhar AI Portfolio` (Stream ID: `16621498356`, Measurement ID: **`G-MKCZ3HC0RB`**)

### 5.2 How Platform Demarcation Works
Every page load and every `pushEvent()` call in `src/lib/analytics.ts` inspects `window.location.hostname` and injects:
- **`site_platform`:**
  - `github_pages` (`*.github.io`)
  - `mooo_firebase` (`shikhars.mooo.com`)
  - `firebase_web_app` (`*.web.app` / `*.firebaseapp.com`)
  - `local` (`localhost` / `127.0.0.1`)
- **`site_host`:** exact hostname (`shikharsingh87.github.io` vs `shikhars.mooo.com`)

### 5.3 GTM Configuration Inside `GTM-NP8ZQSJH`
1. **Tag 1 — `Google Tag - G-MKCZ3HC0RB` (`Google Tag`):**
   - Tag ID: `G-MKCZ3HC0RB`
   - Trigger: `Initialization - All Pages`
2. **Tag 2 — `GA4 - Portfolio Events` (`Google Analytics: GA4 Event`):**
   - Measurement ID: `G-MKCZ3HC0RB`
   - Event Name: `{{Event}}`
   - Trigger: **`CE - Portfolio Events`** (`Custom Event`, regex enabled):
     `^(nav_click|cta_click|project_card_click|filter_select|project_search|project_nav_click|copy_email_click|press_link_click|scroll_depth|section_view|section_engage|dossier_interact|outbound_redirect)$`
   - Tracked `/go/linkedin/` and `/go/github/` redirect bridges (`noindex, nofollow`) attribute CV PDF & outreach clicks to LinkedIn/GitHub in GA4 before redirecting.
   - Event Parameters mapped to `21` User-Defined Data Layer Variables (`dlv - <name>`), including `duration_sec`, `section_id`, `page_path`, `percent`, `action`, `destination`, `site_platform`, and `site_host`.

### 5.4 Tracked Custom Events (Privacy-Safe, No PII)
See [docs/ANALYTICS_REGISTRY.md](docs/ANALYTICS_REGISTRY.md#4-app-event-taxonomy-srclibanalyticsts) for the complete 12-event taxonomy (`nav_click`, `cta_click`, `copy_email_click`, `press_link_click`, `project_card_click`, `filter_select`, `project_search`, `project_nav_click`, `scroll_depth`, `section_view`, `section_engage`, `dossier_interact`).

### 5.5 How to Monitor in GA4 & Looker Studio
1. **Event-Scoped Custom Dimensions & Metrics** *(Admin → Data display → Custom definitions)*:
   - **10 Custom Dimensions:** `site_platform`, `site_host`, `slug`, `tag`, `target`, `location`, `destination`, `percent`, `section_id`, `action`.
   - **1 Custom Metric:** `Section Duration` (`duration_sec`, Unit: `Seconds`).
2. **GA4 Saved Exploration (`Portfolio Funnel & Traffic Command Center`):**
   - **URL:** `https://analytics.google.com/analytics/web/#/analysis/a421919839p571535061/edit/KOk1gLzBSeaDZGJBmBuRVA`
   - **4 Tabs:** `Traffic & Platforms`, `Page Behavior & Time`, `Recruiter Funnel` (5-step funnel with elapsed time + `site_platform` breakdown), and `Section Attention` (`section_id` × `Section Duration`).
3. **Looker Studio Executive Dashboard (`Shikhar Portfolio — Traffic, Page Behavior & Funnel`):**
   - **View URL:** `https://datastudio.google.com/reporting/7a70f8cf-fd93-432d-a7c5-f4a54e6ab052/page/YP5FG`
   - Includes Date range & `site_platform` filters, 4 top scorecards, Traffic & Platform table, Page-Wise Behavior & Time table, and Section Attention & Time (`Section Duration`) table.

---

## 6. Day-2 Operations & Deployment Runbook

### 6.1 Local Validation Before Any Deploy
```bash
cd "/Users/shikharsingh/Shikhar profile"
npm run typecheck
npm run build
```
`npm run build` automatically runs:
1. `scripts/check-content.mjs` (confidentiality guard)
2. `scripts/generate-llms.mjs` (regenerates `public/llms.txt` and `public/llms-full.txt`)
3. `next build` (writes static site to `./out`)

### 6.2 Deploy to GitHub Pages (`shikharsingh87.github.io`)
```bash
/Library/Developer/CommandLineTools/usr/bin/git add -A
/Library/Developer/CommandLineTools/usr/bin/git commit -m "Describe your update"
/Library/Developer/CommandLineTools/usr/bin/git push origin main
```
GitHub Actions automatically builds with `NEXT_PUBLIC_GTM_ID` and deploys to `https://shikharsingh87.github.io/`.

### 6.3 Deploy to Firebase Hosting (`shikhars.mooo.com`)
Ensure `.env.production.local` contains `NEXT_PUBLIC_GTM_ID=GTM-NP8ZQSJH`, then run:
```bash
npm run build
npx -y firebase-tools@14.27.0 deploy --only hosting --project shikhar-ai-portfolio --non-interactive
```

### 6.4 Adding Approved Public Links or Email
When replacing `[YOUR EMAIL]` in `src/lib/site.ts`, add the approved email address to `ALLOWED` in `scripts/check-content.mjs` so the confidentiality check passes while still blocking accidental internal emails/URLs.
