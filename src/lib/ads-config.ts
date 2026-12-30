import { AdConfig } from '@/types/ads';

// Default configuration
const defaultConfig: AdConfig = {
  enabled: true,
  testMode: false,
};

// Environment-based configuration
export const getAdConfig = (): AdConfig => {
  const isProduction = process.env.NODE_ENV === 'production';
  const isTestMode = process.env.NEXT_PUBLIC_ADS_TEST_MODE === 'true';
  const adsEnabled = process.env.NEXT_PUBLIC_ADS_ENABLED !== 'false';

  return {
    enabled: adsEnabled && isProduction,
    testMode: isTestMode || !isProduction,
  };
};

// Utility functions
export const isAdsEnabled = (): boolean => {
  const config = getAdConfig();
  return config.enabled;
};

export const isTestMode = (): boolean => {
  const config = getAdConfig();
  return config.testMode;
};

export const getAdSlot = (position: 'top'): string => {
  // Return empty string as we are now using GAM paths hardcoded in components
  return ''; 
};

export const getAdClient = (): string => {
  // Return empty string as we are now using GAM which doesn't use this client ID
  return '';
};

// Ad analytics helper
export const trackAdEvent = (eventName: string, adPosition: string, additionalData?: any) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      event_category: 'Ads',
      event_label: adPosition,
      ...additionalData,
    });
  }
};

// Ad blocker detection
export const detectAdBlocker = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const testAd = document.createElement('div');
    testAd.innerHTML = '&nbsp;';
    testAd.className = 'adsbox';
    testAd.style.position = 'absolute';
    testAd.style.left = '-10000px';
    testAd.style.width = '1px';
    testAd.style.height = '1px';
    
    document.body.appendChild(testAd);
    
    setTimeout(() => {
      const isBlocked = testAd.offsetHeight === 0;
      document.body.removeChild(testAd);
      resolve(isBlocked);
    }, 100);
  });
};

export default getAdConfig;