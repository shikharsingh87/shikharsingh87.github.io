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

/** Push a structured event to GTM's dataLayer (no PII). Safe no-op on SSR. */
export function pushEvent(payload: AnalyticsEvent) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}
