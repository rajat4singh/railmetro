'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function GlobalAds() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, []);

  return (
    <div
      id="adsense-anchor-ad"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        zIndex: 9999,
        pointerEvents: 'auto',
      }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight: '50px' }}
        data-ad-client="ca-pub-8367067290810845"
        data-ad-slot="7328923076"
        data-ad-format="anchor"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
}
