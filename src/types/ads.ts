// Ad Unit Types and Interfaces

export interface AdUnitConfig {
  path: string;
  sizes: (number[] | string | [number, number])[]; // Support 'fluid' and [width, height]
  divId: string;
  style?: React.CSSProperties;
  className?: string;
  /**
   * Height in pixels reserved for the slot before a creative arrives.
   * The reservation is permanent so the page never reflows when the ad
   * loads, which is a major source of Cumulative Layout Shift.
   */
  reservedHeight?: number;
}

export interface AdUnitProps {
  className?: string;
  style?: React.CSSProperties;
  testMode?: boolean;
  refreshInterval?: number; // Added for ad reloading (in seconds)
  onAdLoad?: () => void;
  onAdError?: (error: Error) => void;
}

export type AdPosition = 'top';

export interface AdConfig {
  enabled: boolean;
  // Keeping these for backward compatibility if needed, or we can remove/update
  client?: string; 
  slots?: {
    top: string;
  };
  testMode: boolean;
}

export interface AdAnalytics {
  impressions: number;
  clicks: number;
  revenue: number;
  ctr: number;
}

// Global GPT interface
declare global {
  interface Window {
    googletag: any;
  }
}
