export type SitePlatform = 'github_pages' | 'mooo_firebase' | 'firebase_web_app' | 'local' | 'other';

export type AnalyticsEvent =
  | { event: 'nav_click'; label: string; destination: string; menu: 'desktop' | 'mobile' | 'project_back' }
  | { event: 'cta_click'; target: 'explore_projects' | 'contact_hero' | 'email' | 'linkedin'; location: string }
  | { event: 'project_card_click'; slug: string; title: string; section: string; status: string; position: number }
  | { event: 'filter_select'; tag: string; result_count: number }
  | { event: 'project_search'; query_length: number; result_count: number }
  | { event: 'project_nav_click'; direction: 'prev' | 'next'; from_slug: string; to_slug: string }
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

/** Push a structured event to GTM's dataLayer with platform/host context (no PII). */
export function pushEvent(payload: AnalyticsEvent) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    ...getSiteContext(),
    ...payload,
  });
}
