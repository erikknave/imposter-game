export const ANALYTICS_PREFERENCE_KEY = 'imposterplay_analytics_v1';

export function analyticsAllowed(): boolean {
  try {
    return localStorage.getItem(ANALYTICS_PREFERENCE_KEY) === 'allowed';
  } catch {
    return false;
  }
}

export function saveAnalyticsPreference(allowed: boolean): boolean {
  try {
    localStorage.setItem(ANALYTICS_PREFERENCE_KEY, allowed ? 'allowed' : 'declined');
    return true;
  } catch {
    return false;
  }
}
