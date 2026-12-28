import ReactGA from 'react-ga4';
import { ANALYTICS_PREFERENCE_KEY, analyticsAllowed } from './analytics-preference';

const isReview = import.meta.env.DEV || import.meta.env.MODE === 'review';
let initialized = false;

export function enableAnalytics(measurementId: string): (() => void) | undefined {
  if (isReview) return;

  const sync = () => {
    const allowed = analyticsAllowed();
    Object.assign(window, { [`ga-disable-${measurementId}`]: !allowed });
    if (allowed && !initialized) {
      ReactGA.initialize(measurementId, {
        gtagOptions: {
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        },
      });
      initialized = true;
    }
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key === ANALYTICS_PREFERENCE_KEY || event.key === null) sync();
  };

  sync();
  window.addEventListener('storage', onStorage);
  window.addEventListener('pageshow', sync);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('pageshow', sync);
  };
}

export const analytics = {
  event(...args: Parameters<typeof ReactGA.event>): void {
    if (initialized && analyticsAllowed()) ReactGA.event(...args);
  },
  send(...args: Parameters<typeof ReactGA.send>): void {
    if (initialized && analyticsAllowed()) ReactGA.send(...args);
  },
};
