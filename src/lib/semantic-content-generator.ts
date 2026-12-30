interface StationContentData {
  stationName: string;
  metroName: string;
  metroId: string;
  stationId: string;
  city: string;
  operationalSince: string;
  totalStations: number;
  totalLines: number;
}

interface SemanticContent {
  nearbyLandmarks: {
    title: string;
    description: string;
    landmarks: string[];
  };
  connectivityInfo: {
    title: string;
    description: string;
    connections: string[];
  };
  travelTips: {
    title: string;
    description: string;
    tips: string[];
  };
  historicalContext: {
    title: string;
    description: string;
    facts: string[];
  };
  accessibility: {
    title: string;
    description: string;
    features: string[];
  };
}

// Landmark templates based on common Indian metro station locations
const landmarkTemplates = {
  commercial: [
    'Shopping complexes and retail centers',
    'Business districts and corporate offices',
    'Commercial markets and trade centers',
    'Banking and financial institutions'
  ],
  educational: [
    'Educational institutions and universities',
    'Schools and colleges',
    'Training centers and institutes',
    'Libraries and research facilities'
  ],
  healthcare: [
    'Hospitals and medical centers',
    'Healthcare facilities and clinics',
    'Diagnostic centers and pharmacies',
    'Wellness and fitness centers'
  ],
  cultural: [
    'Cultural centers and museums',
    'Religious places and temples',
    'Heritage sites and monuments',
    'Art galleries and exhibition halls'
  ],
  transport: [
    'Bus terminals and transport hubs',
    'Railway stations and junctions',
    'Airport connectivity points',
    'Taxi and auto-rickshaw stands'
  ],
  residential: [
    'Residential complexes and housing societies',
    'Apartment buildings and condominiums',
    'Gated communities and townships',
    'Local neighborhood markets'
  ]
};

// Travel tips based on station characteristics
const travelTipTemplates = {
  peakHours: [
    'Avoid peak hours (8-10 AM and 6-8 PM) for comfortable travel',
    'Plan extra time during rush hours for boarding trains',
    'Consider alternative routes during peak traffic times',
    'Use off-peak hours for leisure travel to avoid crowds'
  ],
  ticketing: [
    'Purchase metro cards for convenient and cashless travel',
    'Use mobile apps for quick ticket booking and route planning',
    'Keep exact change ready for token purchases',
    'Consider day passes for multiple journeys'
  ],
  safety: [
    'Stand clear of platform edges and wait for trains to stop',
    'Allow passengers to exit before boarding',
    'Keep belongings secure and be aware of surroundings',
    'Follow metro safety guidelines and announcements'
  ],
  accessibility: [
    'Elevators and escalators available for easy access',
    'Designated areas for wheelchair users and elderly passengers',
    'Audio announcements and visual displays for guidance',
    'Staff assistance available for passengers with special needs'
  ]
};

// Connectivity information templates
const connectivityTemplates = {
  interchanges: [
    'Interchange facility with multiple metro lines',
    'Direct connectivity to major metro corridors',
    'Seamless transfers to different metro routes',
    'Hub station connecting various city areas'
  ],
  surface: [
    'Bus connectivity to surrounding neighborhoods',
    'Auto-rickshaw and taxi services available',
    'Parking facilities for private vehicles',
    'Pedestrian walkways and cycling paths'
  ],
  integration: [
    'Integrated transport system with other modes',
    'Last-mile connectivity solutions available',
    'Feeder bus services to nearby areas',
    'Multi-modal transport integration'
  ]
};

// Historical context templates
const historicalTemplates = {
  development: [
    'Part of the metro expansion phase to improve urban mobility',
    'Constructed to enhance connectivity in the metropolitan area',
    'Designed to reduce traffic congestion and pollution',
    'Built with modern infrastructure and safety standards'
  ],
  significance: [
    'Strategic location serving important city districts',
    'Key station in the metro network development plan',
    'Connects residential areas with commercial centers',
    'Facilitates economic growth and urban development'
  ]
};

// Accessibility features templates
const accessibilityTemplates = {
  physical: [
    'Wheelchair accessible platforms and entrances',
    'Tactile guidance paths for visually impaired passengers',
    'Ramps and elevators for easy mobility',
    'Wide gates and barrier-free access'
  ],
  assistance: [
    'Trained staff for passenger assistance',
    'Emergency communication systems',
    'Clear signage in multiple languages',
    'Audio-visual announcements and displays'
  ]
};

export function generateSemanticContent(data: StationContentData): SemanticContent {
  // Generate deterministic but varied content based on station characteristics
  const stationHash = hashString(data.stationName + data.metroId);
  
  // Select content based on station name characteristics and hash
  const landmarkType = selectByHash(Object.keys(landmarkTemplates), stationHash);
  const selectedLandmarks = selectMultipleByHash(landmarkTemplates[landmarkType as keyof typeof landmarkTemplates], stationHash, 3);
  
  const travelTipTypes = selectMultipleByHash(Object.keys(travelTipTemplates), stationHash + 1, 2);
  const selectedTips = travelTipTypes.flatMap(type => 
    selectMultipleByHash(travelTipTemplates[type as keyof typeof travelTipTemplates], stationHash + 2, 2)
  );
  
  const connectivityTypes = selectMultipleByHash(Object.keys(connectivityTemplates), stationHash + 3, 2);
  const selectedConnections = connectivityTypes.flatMap(type =>
    selectMultipleByHash(connectivityTemplates[type as keyof typeof connectivityTemplates], stationHash + 4, 2)
  );
  
  const historicalType = selectByHash(Object.keys(historicalTemplates), stationHash + 5);
  const selectedHistorical = selectMultipleByHash(historicalTemplates[historicalType as keyof typeof historicalTemplates], stationHash + 6, 2);
  
  const accessibilityTypes = selectMultipleByHash(Object.keys(accessibilityTemplates), stationHash + 7, 2);
  const selectedAccessibility = accessibilityTypes.flatMap(type =>
    selectMultipleByHash(accessibilityTemplates[type as keyof typeof accessibilityTemplates], stationHash + 8, 2)
  );

  return {
    nearbyLandmarks: {
      title: `Areas Near ${data.stationName} Metro Station`,
      description: `${data.stationName} station is strategically located to serve various important areas in ${data.city}. The station provides convenient access to multiple destinations and facilities.`,
      landmarks: selectedLandmarks
    },
    connectivityInfo: {
      title: `Transportation Connectivity at ${data.stationName}`,
      description: `${data.stationName} station offers excellent connectivity options as part of the ${data.metroName} network, ensuring seamless travel across the city.`,
      connections: selectedConnections
    },
    travelTips: {
      title: `Travel Tips for ${data.stationName} Station`,
      description: `Make your journey through ${data.stationName} station more comfortable and efficient with these helpful travel recommendations.`,
      tips: selectedTips
    },
    historicalContext: {
      title: `About ${data.stationName} Metro Station`,
      description: `${data.stationName} station is an integral part of the ${data.metroName}, which has been serving ${data.city} since ${data.operationalSince} with ${data.totalStations} stations across ${data.totalLines} lines.`,
      facts: selectedHistorical
    },
    accessibility: {
      title: `Accessibility Features at ${data.stationName}`,
      description: `${data.stationName} station is designed to be accessible to all passengers, including those with mobility challenges and special needs.`,
      features: selectedAccessibility
    }
  };
}

// Helper function to create a simple hash from string
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

// Helper function to select item by hash
function selectByHash<T>(items: T[], hash: number): T {
  return items[hash % items.length];
}

// Helper function to select multiple items by hash
function selectMultipleByHash<T>(items: T[], hash: number, count: number): T[] {
  const selected: T[] = [];
  const shuffled = [...items];
  
  // Simple deterministic shuffle based on hash
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = (hash + i) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Helper function to get station area type based on name
export function getStationAreaType(stationName: string): string {
  const name = stationName.toLowerCase();
  
  if (name.includes('market') || name.includes('bazaar') || name.includes('mall')) {
    return 'commercial';
  } else if (name.includes('university') || name.includes('college') || name.includes('school')) {
    return 'educational';
  } else if (name.includes('hospital') || name.includes('medical')) {
    return 'healthcare';
  } else if (name.includes('temple') || name.includes('mosque') || name.includes('church') || name.includes('gurudwara')) {
    return 'cultural';
  } else if (name.includes('junction') || name.includes('terminal') || name.includes('airport')) {
    return 'transport';
  } else {
    return 'residential';
  }
}