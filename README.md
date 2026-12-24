# AI portfolio site

A public, no-login portfolio of AI and automation projects. Next.js (App Router, static export), Tailwind CSS, no database. Served by nginx on Google Cloud Run.

- 12 projects, one landing page plus one detail page per project (`/projects/<slug>/`)
- All content lives in one typed file: `src/data/projects.ts`
- Dark navy theme with an off-white alternative (toggle in the nav, remembered per visitor)
- Motion is plain CSS: drifting glow, shimmer headline, stack ticker, scroll-driven reveals, a journey line that draws itself, flowing architecture arrows, a scroll progress bar, and an optional cursor-follow glow on cards. Everything stops when the visitor has Reduce Motion on, and browsers without scroll-driven animation just show a static page.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Before launch, replace the two placeholders in `src/lib/site.ts`: `email` (`[YOUR EMAIL]`) and `linkedin` (`[YOUR LINKEDIN URL]`).

```bash
npm run build        # runs the confidentiality check, then writes the static site to ./out
npm start            # serves ./out at http://localhost:8080
```

## Add or edit a project

Add one entry to the array in `src/data/projects.ts`. The type in `src/data/types.ts` tells you every field. The landing page card, the filter chips, the detail page, the journey flow, the architecture diagram and the previous/next links all come from that one entry.

- `journey` uses icon names listed in `src/components/Icon.tsx`
- `architecture.nodes` and `.edges` drive the SVG diagram (`src/components/ArchitectureDiagram.tsx`)
- `tags` drives the filter chips; `section` picks the group on the landing page

## Confidentiality

The site must show architecture and outcomes only. `npm run build` runs `scripts/check-content.mjs`, which fails the build if the content contains an email address, a URL, a GCP project ID or a long key-like string. Put real vendor, partner, system and employee names in `scripts/denylist.txt` (one per line) and the build fails if any of them appears.

Before launch, read every entry once against these rules: no real vendor names where avoidable, no internal email addresses, spreadsheet IDs, project IDs, internal URLs, API keys, employee names or screenshots with live data. Regulated projects (investor complaints) stay high level. The footer line "Details generalised to protect confidential company data." is on every page.

## Deploy to Cloud Run

Prerequisites: the `gcloud` CLI, and a Google Cloud project you control with billing on.

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
```

Deploy (builds the Dockerfile in Cloud Build and publishes a public service):

```bash
gcloud run deploy ai-portfolio \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --cpu 1 --memory 256Mi \
  --min-instances 0 --max-instances 3
```

The command prints the service URL (`https://ai-portfolio-<hash>-el.a.run.app`). Re-run the same command to publish changes.

### Custom domain (optional)

```bash
gcloud beta run domain-mappings create --service ai-portfolio --domain portfolio.example.com --region asia-south1
```

Then add the DNS records it prints at your domain registrar.

### Test the container locally

```bash
docker build -t ai-portfolio .
docker run --rm -p 8080:8080 ai-portfolio    # http://localhost:8080
```

## Troubleshooting

- **`--allow-unauthenticated` is refused, or the URL returns 403.** If the project sits inside a company Google Cloud organisation, an organisation policy (domain restricted sharing) can block public access. Use a project outside that organisation, or ask the policy owner for an exception.
- **Build fails with "Confidentiality check failed".** Read the findings it prints, fix the entry, and rebuild. Do not remove the check.
- **Permission errors on deploy.** Your account needs the Cloud Run Admin, Cloud Build Editor and Service Account User roles on the project.

## Project layout

```
src/app/                   pages: landing, /projects/[slug], 404, global CSS (theme + all motion)
src/components/            ArchitectureDiagram, JourneyFlow, WorkGrid, SiteNav, CardGlow, ...
src/data/projects.ts       all content (typed)
src/lib/site.ts            name, contact, headline, principles, filters
scripts/check-content.mjs  confidentiality guard
Dockerfile, nginx.conf     container: Node build stage, then nginx on port 8080
```

## Optional cursor-follow glow

`src/components/CardGlow.tsx` adds a soft spotlight that follows the pointer over project cards. It only runs on devices with a mouse and when Reduce Motion is off. To remove it, delete `<CardGlow />` from `src/app/page.tsx`.
