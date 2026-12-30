export interface Station {
  id: string;
  name: string;
  nameHindi?: string;
  line: string;
  lineColor: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface RouteStep {
  station: Station;
  action: 'board' | 'alight' | 'interchange' | 'continue';
  line: string;
  lineColor: string;
  duration?: number; // in minutes
  isInterchange?: boolean;
  interchangeLines?: string[];
}

export interface RouteInfo {
  from: Station;
  to: Station;
  distance: string;
  duration: string;
  fare: number;
  fareFormatted: string;
  totalStations: number;
  interchanges: number;
  lines: number;
  steps: RouteStep[];
  firstTrain: string;
  lastTrain: string;
  frequency: string;
  peakHours: string[];
}

export interface RouteParams {
  metro: string;
  route: string;
}

export interface ParsedRoute {
  from: string;
  to: string;
  fromSlug: string;
  toSlug: string;
}

export interface RouteMetadata {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
    image?: string;
  };
  twitter: {
    title: string;
    description: string;
    image?: string;
  };
}

export interface QuickInfoItem {
  value: string;
  label: string;
  color: string;
  icon?: string;
}

export interface TravelTip {
  icon: string;
  text: string;
}

export interface FareOption {
  type: string;
  price: number;
  priceFormatted: string;
  discount?: number;
}

export interface RouteAlert {
  type: 'warning' | 'info' | 'success' | 'error';
  icon: string;
  message: string;
  details?: string;
}

// Utility type for route generation
export interface RouteGenerator {
  metroId: string;
  stations: Station[];
  generateAllRoutes(): string[];
  generateRouteSlug(from: string, to: string): string;
  parseRouteSlug(slug: string): ParsedRoute | null;
}

// Loading states
export interface RouteLoadingState {
  isLoading: boolean;
  error?: string;
  data?: RouteInfo;
}

// Mobile-specific interfaces
export interface MobileRouteProps {
  route: RouteInfo;
  metro: {
    id: string;
    name: string;
    color: string;
    gradient: string;
    icon: string;
  };
  isLoading?: boolean;
}

export interface StatusBarProps {
  time?: string;
  title?: string;
  battery?: string;
}

export interface RouteSearchProps {
  from: string;
  to: string;
  onSwap?: () => void;
  onSearch?: () => void;
  isReadonly?: boolean;
}