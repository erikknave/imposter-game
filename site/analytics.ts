import ReactGA from 'react-ga4';

const isReview = import.meta.env.DEV || import.meta.env.MODE === 'review';

export function enableAnalytics(measurementId: string): void {
  if (!isReview) ReactGA.initialize(measurementId);
}

export const analytics = {
  event(...args: Parameters<typeof ReactGA.event>): void {
    if (!isReview) ReactGA.event(...args);
  },
  send(...args: Parameters<typeof ReactGA.send>): void {
    if (!isReview) ReactGA.send(...args);
  },
};
