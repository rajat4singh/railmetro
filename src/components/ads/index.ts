// Ad Components
export { default as AdUnit } from './AdUnit';
export { default as TopAdUnit } from './TopAdUnit';

// Ad Configuration and Utilities
export { 
  getAdConfig, 
  isAdsEnabled, 
  isTestMode, 
  getAdSlot, 
  getAdClient,
  trackAdEvent,
  detectAdBlocker 
} from '@/lib/ads-config';

// Types
export type {
  AdUnitConfig,
  AdUnitProps,
  AdPosition,
  AdConfig,
  AdAnalytics
} from '@/types/ads';

// Constants
export const AdPositions = {
  TOP: 'top',
} as const;