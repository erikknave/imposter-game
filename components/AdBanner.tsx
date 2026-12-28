import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, ADSENSE_SLOT } from '../constants';

declare global {
  interface Window { adsbygoogle?: unknown[] }
}

const isConfigured = !import.meta.env.DEV && import.meta.env.MODE !== 'review'
  && import.meta.env.VITE_ADSENSE_CMP_READY === 'true' && ADSENSE_SLOT !== '0000000000';

/** En responsiv reklamruta från Google AdSense. Visas bara när ID:n är ifyllda. */
export const AdBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  const pushed = useRef(false);

  useEffect(() => {
    if (!isConfigured || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* annonsblockerare eller ingen annons – ignorera */
    }
  }, []);

  if (!isConfigured) return null;

  return (
    <div className={`w-full max-w-md mx-auto ${className}`}>
      <div className="text-white/30 text-[9px] uppercase tracking-[0.2em] mb-1 text-center">Ad</div>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={ADSENSE_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};
