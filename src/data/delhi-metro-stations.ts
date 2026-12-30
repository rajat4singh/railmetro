// Delhi Metro Stations Data and URL utilities

// Legacy station data (kept for compatibility)
export const delhiMetroStations = [
  'Kashmere Gate',
  'Red Fort',
  'Jama Masjid',
  'Delhi Gate',
  'ITO',
  'Mandi House',
  'Janpath',
  'Central Secretariat',
  'Khan Market',
  'JLN Stadium',
  'Jangpura',
  'Lajpat Nagar',
  'Moolchand',
  'Kailash Colony',
  'Nehru Place',
  'Kalkaji Mandir',
  'Govind Puri',
  'Harkesh Nagar Okhla',
  'Jasola Apollo',
  'Sarita Vihar',
  'Mohan Estate',
  'Tughlakabad',
  'Badarpur',
  'Sarai',
  'NHPC Chowk',
  'Mewla Maharajpur',
  'Sector 28',
  'Badkal Mor',
  'Old Faridabad',
  'Neelam Chowk Ajronda',
  'Bata Chowk',
  'Escorts Mujesar',
  'Sant Surdas',
  'Raja Nahar Singh'
];

/**
 * Generate URL for Delhi Metro route
 * @param from Source station name
 * @param to Destination station name
 * @returns URL string or null if invalid
 */
export function generateRouteUrl(from: string, to: string): string | null {
  if (!from || !to || from === to) {
    return null;
  }

  // Convert station names to URL-friendly slugs
  const fromSlug = from.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

  const toSlug = to.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

  if (!fromSlug || !toSlug) {
    return null;
  }

  return `/delhi/${fromSlug}-to-${toSlug}`;
}

/**
 * Parse route URL to extract station names
 * @param url URL path like "/delhi/kashmere-gate-to-rajiv-chowk" or "/delhi/akshardham-metro-station-to-arjan-garh-metro-station"
 * @returns Object with origin and destination or null if invalid
 */
export function parseRouteUrl(url: string): { origin: string; destination: string } | null {
  // Remove leading slash and split by '/'
  const parts = url.replace(/^\//, '').split('/');
  
  if (parts.length !== 2 || parts[0] !== 'delhi') {
    return null;
  }

  const routePart = parts[1];
  
  // Look for the pattern "station1-to-station2" or "station1-metro-station-to-station2-metro-station"
  let toIndex = routePart.lastIndexOf('-metro-station-to-');
  let toSeparator = '-metro-station-to-';
  
  // If not found, try the simpler pattern
  if (toIndex === -1) {
    toIndex = routePart.lastIndexOf('-to-');
    toSeparator = '-to-';
  }
  
  if (toIndex === -1) {
    return null;
  }

  const fromSlug = routePart.substring(0, toIndex);
  const toSlug = routePart.substring(toIndex + toSeparator.length);

  if (!fromSlug || !toSlug) {
    return null;
  }

  // Remove '-metro-station' suffix if present and convert slugs back to station names
  const cleanFromSlug = fromSlug.replace(/-metro-station$/, '');
  const cleanToSlug = toSlug.replace(/-metro-station$/, '');
  
  const origin = cleanFromSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const destination = cleanToSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return { origin, destination };
}

/**
 * Validate if a station name exists in Delhi Metro
 * @param stationName Station name to validate
 * @returns boolean indicating if station exists
 */
export function isValidDelhiMetroStation(stationName: string): boolean {
  // This is a simple check - in a real implementation, you'd check against the actual station list
  return stationName && stationName.length > 0;
}

/**
 * Get suggestions for station names based on partial input
 * @param input Partial station name
 * @param limit Maximum number of suggestions
 * @returns Array of suggested station names
 */
export function getStationSuggestions(input: string, limit: number = 10): string[] {
  if (!input || input.length < 2) {
    return [];
  }

  const inputLower = input.toLowerCase();
  
  return delhiMetroStations
    .filter(station => station.toLowerCase().includes(inputLower))
    .slice(0, limit);
}

/**
 * Format station name for display
 * @param stationName Raw station name
 * @returns Formatted station name
 */
export function formatStationName(stationName: string): string {
  return stationName
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Extract metro line information from station name if available
 * @param stationName Station name
 * @returns Object with line information or null
 */
export function getStationLineInfo(stationName: string): { line: string; color: string } | null {
  // This would typically be implemented with a proper station-to-line mapping
  // For now, return null as this information is handled by the delhi-metro service
  return null;
}