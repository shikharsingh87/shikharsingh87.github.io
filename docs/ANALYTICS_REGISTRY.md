# GA4 & GTM Analytics Registry (Single Source of Truth)

Use this document as the permanent reference for **Google Tag Manager** and **Google Analytics 4** across `https://shikharsingh87.github.io/` and `https://shikhars.mooo.com/`. Whenever UI, routes, or interactions change, evaluate every item in **Section 5 (Change-Impact Checklist)** before deploying.

---

## 1. Account & Container Inventory

| Platform | Name | Identifier |
| :--- | :--- | :--- |
| **GTM Account** | `Shikhar Portfolio` | `6440527667` |
| **GTM Container** | `shikharsingh87.github.io` | Container ID: `329469260` · Public ID: **`GTM-NP8ZQSJH`** |
| **GTM Published Version** | `Version 5` — `Portfolio 2026 - Outbound Redirect Bridges` | Live on both `github.io` and `mooo.com` |
| **GA4 Account** | `Shikhar Portfolio` | `421919839` |
| **GA4 Property** | `Shikhar AI Portfolio` | Property ID: `571535061` (Time zone: India) |
| **GA4 Web Stream** | `Shikhar AI Portfolio` | Stream ID: `16621498356` · Measurement ID: **`G-MKCZ3HC0RB`** |
| **GA4 Saved Explorations** | `Platform Comparison — GitHub vs mooo.com` & `Portfolio Funnel & Traffic Command Center` | 4-tab command center (`Traffic & Platforms`, `Page Behavior & Time`, `Recruiter Funnel`, `Section Attention`) |
| **Looker Studio Report** | `Shikhar Portfolio — Traffic, Page Behavior & Funnel` | `https://datastudio.google.com/reporting/7a70f8cf-fd93-432d-a7c5-f4a54e6ab052/page/YP5FG` |

---

## 2. GTM Configuration (`GTM-NP8ZQSJH`)

### 2.1 Tags
1. **`Google Tag - G-MKCZ3HC0RB`** (`Google Tag`)
   - Tag ID: `G-MKCZ3HC0RB`
   - Trigger: `Initialization - All Pages`
2. **`GA4 - Portfolio Events`** (`Google Analytics: GA4 Event`)
   - Measurement ID: `G-MKCZ3HC0RB`
   - Event Name: `{{Event}}`
   - Trigger: `CE - Portfolio Events`
   - Mapped Event Parameters (`21` User-Defined Data Layer Variables):
     `site_platform`, `site_host`, `slug`, `title`, `section`, `status`, `tag`, `target`, `location`, `theme`, `direction`, `result_count`, `query_length`, `label`, `menu`, `destination`, `percent`, `page_path`, `section_id`, `action`, `duration_sec`.

### 2.2 Trigger
- **`CE - Portfolio Events`** (`Custom Event`, **Use regex matching** enabled):
  ```regex
  ^(nav_click|cta_click|project_card_click|filter_select|project_search|project_nav_click|copy_email_click|press_link_click|scroll_depth|section_view|section_engage|dossier_interact|outbound_redirect)$
  ```

### 2.3 User-Defined Data Layer Variables (`dlv - <name>`)
| GTM Variable Name | Data Layer Key | Purpose |
| :--- | :--- | :--- |
| `dlv - site_platform` | `site_platform` | `github_pages` \| `mooo_firebase` \| `firebase_web_app` \| `local` \| `other` |
| `dlv - site_host` | `site_host` | Exact hostname (`shikharsingh87.github.io` vs `shikhars.mooo.com`) |
| `dlv - slug` | `slug` | Project route slug |
| `dlv - title` | `title` | Project title |
| `dlv - section` | `section` | Project section (`Applied AI automations`, etc.) |
| `dlv - status` | `status` | `Live` \| `Built` \| `Designed` |
| `dlv - tag` | `tag` | Selected filter tag (`All`, `Gemini-powered`, etc.) |
| `dlv - target` | `target` | CTA identifier (`explore_selected_work`, `linkedin`, `github`, etc.) |
| `dlv - location` | `location` | UI placement (`footer`, `dossier_card`, `impact_strip`) |
| `dlv - theme` | `theme` | Legacy theme toggle (`dark` \| `light`) |
| `dlv - direction` | `direction` | `prev` \| `next` \| `back` |
| `dlv - result_count` | `result_count` | Matching project count after filter/search |
| `dlv - query_length` | `query_length` | Search string length (no raw text/PII) |
| `dlv - label` | `label` | Link/nav label clicked |
| `dlv - menu` | `menu` | `desktop` \| `mobile` \| `project_back` |
| `dlv - destination` | `destination` | Target URL or anchor |
| `dlv - percent` | `percent` | Scroll depth milestone (`25`, `50`, `75`, `90`, `100`) |
| `dlv - page_path` | `page_path` | Route path where scroll/section fired |
| `dlv - section_id` | `section_id` | Section ID viewed (`home`, `press`, `work`, `certifications`, `experience`, `about`, `toolkit`, `contact`) |
| `dlv - action` | `action` | Interaction type (`hover` \| `cta` \| `folder_click`) |
| `dlv - duration_sec` | `duration_sec` | Active visible seconds spent in a section (`section_engage`) |

---

## 3. GA4 Custom Dimensions (`G-MKCZ3HC0RB`)

All `10` Event-scoped custom dimensions registered under **Admin → Data display → Custom definitions**:
1. `site_platform`
2. `site_host`
3. `slug`
4. `tag`
5. `target`
6. `location`
7. `destination`
8. `percent`
9. `section_id`
10. `action`

**Event-scoped Custom Metric:**
1. **`Section Duration`** (`duration_sec`, Unit: `Seconds`) — measures active time spent per `section_id` via `section_engage`.

---

## 4. App Event Taxonomy (`src/lib/analytics.ts`)

| Event Name | Source Component(s) | Required Parameters |
| :--- | :--- | :--- |
| `nav_click` | `SiteNav.tsx` | `label`, `destination`, `menu` |
| `cta_click` | `DossierCard.tsx`, `ImpactStrip.tsx`, `page.tsx` | `target` (`email`, `linkedin`, `github`, `certification`, `view_work`, etc.), `location`, `label?`, `destination?` |
| `copy_email_click` | `CopyEmailButton.tsx` | `location` (`footer`) |
| `press_link_click` | `page.tsx` | `label`, `destination` |
| `project_card_click` | `WorkGrid.tsx` | `slug`, `title`, `section`, `status`, `position` |
| `filter_select` | `WorkGrid.tsx` | `tag`, `result_count` |
| `project_search` | `WorkGrid.tsx` | `query_length`, `result_count` |
| `project_nav_click` | `projects/[slug]/page.tsx` | `direction`, `from_slug`, `to_slug` |
| `scroll_depth` | `ScrollTracker.tsx` | `percent` (`25/50/75/90/100`), `page_path` |
| `section_view` | `ScrollTracker.tsx` | `section_id`, `page_path` |
| `section_engage` | `ScrollTracker.tsx` | `section_id`, `page_path`, `duration_sec` |
| `dossier_interact` | `DossierCard.tsx` | `action` (`hover` \| `cta` \| `folder_click`), `destination?` |
| `outbound_redirect` | `go/[target]/GoRedirectClient.tsx` | `target` (`linkedin` \| `github`), `destination` |

*Note:* Every event automatically includes `site_platform` and `site_host` via `pushEvent()`. Append `?debug_gtm=1` to any URL to print `[GTM dataLayer]` payloads in DevTools Console.

---

## 5. Change-Impact Checklist (Run Before Any Deploy)

1. **New button, link, or interactive UI added?**
   - Wire `pushEvent(...)` or `<TrackedAnchor>` / `<TrackedLink>` in code.
   - If a **new event name** is introduced, update the regex in GTM trigger **`CE - Portfolio Events`** and publish a new GTM version.
2. **New event parameter introduced?**
   - Add a `dlv - <param>` Data Layer variable in GTM, map it inside **`GA4 - Portfolio Events`**, publish GTM, and register it as an Event-scoped custom dimension in **GA4 → Admin → Custom definitions** if needed in Explorations.
3. **New `<section id="...">` or route added?**
   - `ScrollTracker.tsx` automatically picks up any `<section id="...">` or `<footer id="...">` and new routes for `scroll_depth` + `section_view`.
   - Verify `sitemap.ts` and `scripts/generate-llms.mjs` include any new route.
4. **New external domain or host added?**
   - Update `getSiteContext()` in `src/lib/analytics.ts` and inline snippet in `src/components/Analytics.tsx`.
5. **Local verification:**
   - Test on `http://localhost:3000/?debug_gtm=1` in DevTools Console before pushing to GitHub Pages or deploying Firebase Hosting.
