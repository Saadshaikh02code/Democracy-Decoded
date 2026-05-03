import { supabase } from '../lib/supabase';
import type { AnalyticsEvent } from '../types';

export async function trackEvent(event: AnalyticsEvent) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from('analytics_events').insert({
      user_id: user?.id ?? null,
      event_type: event.event_type,
      event_data: event.event_data ?? {},
      page_path: event.page_path ?? window.location.pathname,
    });
  } catch {
    // Analytics should never break the app
  }
}

export function trackPageView(path: string) {
  trackEvent({ event_type: 'page_view', page_path: path });
}

export function trackFeatureUse(feature: string) {
  trackEvent({ event_type: 'feature_use', event_data: { feature } });
}
