export type SitePlatform = 'github_pages' | 'mooo_firebase' | 'firebase_web_app' | 'local' | 'other';

export type AnalyticsEvent =
  | { event: 'nav_click'; label: string; destination: string; menu: 'desktop' | 'mobile' | 'project_back' }
  | {
      event: 'cta_click';
      target:
        | 'explore_selected_work'
        | 'jump_to_case_studies'
        | 'scroll_to_impact'
        | 'show_more_projects'
        | 'show_less_projects'
        | 'experience_prev'
        | 'experience_next'
        | 'faq_toggle'
        | 'linkedin'
        | 'github'
        | 'email'
        | 'certification';
      location: string;
      label?: string;
      destination?: string;
    }
  | { event: 'copy_email_click'; location: 'footer' }
  | { event: 'press_link_click'; label: string; destination: string }
  | { event: 'project_card_click'; slug: string; title: string; section: string; status: string; position: number }
  | { event: 'filter_select'; tag: string; result_count: number }
  | { event: 'project_search'; query_length: number; result_count: number }
  | { event: 'project_nav_click'; direction: 'prev' | 'next' | 'back'; from_slug: string; to_slug: string }
  | { event: 'scroll_depth'; percent: 25 | 50 | 75 | 90 | 100; page_path: string }
  | { event: 'section_view'; section_id: string; page_path: string }
  | { event: 'section_engage'; section_id: string; page_path: string; duration_sec: number }
  | { event: 'dossier_interact'; action: 'hover' | 'cta' | 'folder_click'; destination?: string }
  | { event: 'outbound_redirect'; target: 'linkedin' | 'github'; destination: string }
  | { event: 'theme_toggle'; theme: 'dark' | 'light' };

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function getSiteContext(): { site_platform: SitePlatform; site_host: string } {
  if (typeof window === 'undefined') {
    return { site_platform: 'other', site_host: '' };
  }
  const host = window.location.hostname.toLowerCase();
  if (host.endsWith('github.io')) return { site_platform: 'github_pages', site_host: host };
  if (host === 'shikhars.mooo.com') return { site_platform: 'mooo_firebase', site_host: host };
  if (host.endsWith('web.app') || host.endsWith('firebaseapp.com')) {
    return { site_platform: 'firebase_web_app', site_host: host };
  }
  if (host === 'localhost' || host === '127.0.0.1') return { site_platform: 'local', site_host: host };
  return { site_platform: 'other', site_host: host };
}


function getUtmContext(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
    const out: Record<string, string> = {};
    let hasNew = false;
    for (const k of keys) {
      const v = params.get(k);
      if (v) {
        out[k] = v;
        hasNew = true;
      }
    }
    if (hasNew) {
      window.sessionStorage.setItem('portfolio_utm', JSON.stringify(out));
      return out;
    }
    const saved = window.sessionStorage.getItem('portfolio_utm');
    return saved ? (JSON.parse(saved) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

/** Push a structured event to GTM's dataLayer with platform/host context (no PII). */
export function pushEvent(payload: AnalyticsEvent) {
  if (typeof window === 'undefined') return;
  const enriched = {
    ...getSiteContext(),
    ...getUtmContext(),
    ...payload,
  };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(enriched);

  if (window.location.search.includes('debug_gtm=1')) {
    // Helps verify every click/scroll event live in DevTools without PII.
    console.info('[GTM dataLayer]', enriched);
  }
  window.dispatchEvent(new CustomEvent('portfolio:datalayer', { detail: enriched }));
}
