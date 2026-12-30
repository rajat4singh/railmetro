'use client';

import React, { useEffect } from 'react';
import { AdUnitProps } from '@/types/ads';

const TopAdUnit: React.FC<AdUnitProps> = ({
  className = '',
  style = {},
  testMode = false,
  onAdLoad,
  onAdError,
}) => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  }, []);

  return (
    <div className={`top-ad-unit mb-6 ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-8367067290810845"
        data-ad-slot="7332531505"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </div>
  );
};

export default TopAdUnit;