import { ANALYTICS_PREFERENCE_KEY, analyticsAllowed, saveAnalyticsPreference } from './analytics-preference';

const controls = document.querySelector<HTMLElement>('#analytics-controls');
const status = document.querySelector<HTMLElement>('#analytics-status');

if (controls && status) {
  function updateStatus(): void {
    status!.textContent = analyticsAllowed() ? 'Analytics preference: allowed.' : 'Analytics preference: off.';
  }

  for (const button of controls.querySelectorAll<HTMLButtonElement>('button[data-analytics]')) {
    button.addEventListener('click', () => {
      if (saveAnalyticsPreference(button.dataset.analytics === 'allow')) {
        updateStatus();
      } else {
        status.textContent = 'This browser could not save your preference. Check your site storage settings.';
      }
    });
  }

  updateStatus();
  controls.hidden = false;
  window.addEventListener('pageshow', updateStatus);
  window.addEventListener('storage', event => {
    if (event.key === ANALYTICS_PREFERENCE_KEY || event.key === null) updateStatus();
  });
}
