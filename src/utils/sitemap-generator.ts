import { parseMetroSourceFile } from './metro-parser';
import { metros } from '@/data/metros';

export interface StationRoute {
  from: string;
  to: string;
  url: string;
}

/**
 * Generate route URL for a metro system
 */
export function generateStationSlug(stationName: string): string {
  return stationName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

/**
 * Generate route URL for a metro system
 */
export function generateRouteUrl(metroId: string, fromStation: string, toStation: string): string {
  const fromSlug = generateStationSlug(fromStation);
  const toSlug = generateStationSlug(toStation);
  
  return `/${metroId}/${fromSlug}-to-${toSlug}`;
}

/**
 * Extract station names from metro data
 */
export function extractStationNames(metroData: any): string[] {
  if (!metroData || typeof metroData !== 'object') {
    return [];
  }

  const stations: string[] = [];
  
  // Extract station names from the metro data object
  for (const [key, value] of Object.entries(metroData)) {
    if (value && typeof value === 'object' && 'name' in value) {
      const stationData = value as { name: string };
      if (stationData.name && typeof stationData.name === 'string') {
        stations.push(stationData.name);
      }
    }
  }
  
  // Remove duplicates and sort
  return [...new Set(stations)].sort();
}

/**
 * Generate all possible route combinations for a metro system
 */
export function generateMetroRouteCombinations(metroId: string): StationRoute[] {
  try {
    const parsedData = parseMetroSourceFile(metroId);
    if (!parsedData || !parsedData.metroData) {
      console.warn(`No metro data found for ${metroId}`);
      return [];
    }

    const stations = extractStationNames(parsedData.metroData);
    const routes: StationRoute[] = [];

    // Generate all combinations (excluding same station routes)
    for (let i = 0; i < stations.length; i++) {
      for (let j = 0; j < stations.length; j++) {
        if (i !== j) {
          const from = stations[i];
          const to = stations[j];
          const url = generateRouteUrl(metroId, from, to);
          
          routes.push({ from, to, url });
        }
      }
    }

    return routes;
  } catch (error) {
    console.error(`Error generating route combinations for ${metroId}:`, error);
    return [];
  }
}

/**
 * Get fallback stations for metros without parsed data
 */
export function getFallbackStations(metroId: string): string[] {
  // Fallback station lists for metros that might not have complete data
  const fallbackStations: { [key: string]: string[] } = {
    delhi: [
      'Kashmere Gate', 'Red Fort', 'Jama Masjid', 'Delhi Gate', 'ITO',
      'Mandi House', 'Janpath', 'Central Secretariat', 'Khan Market',
      'JLN Stadium', 'Jangpura', 'Lajpat Nagar', 'Moolchand',
      'Kailash Colony', 'Nehru Place', 'Kalkaji Mandir', 'Govind Puri',
      'Rajiv Chowk', 'Connaught Place', 'Dwarka Sector 21'
    ],
    mumbai: [
      'Versova', 'Andheri', 'Azad Nagar', 'DN Nagar', 'Dahisar East',
      'Ghatkopar', 'Asalpha', 'Jagruti Nagar', 'Marol Naka'
    ],
    bangalore: [
      'Nagasandra', 'Dasarahalli', 'Jalahalli', 'Peenya Industry',
      'Peenya', 'Goraguntepalya', 'Yeshwantpur', 'Sandal Soap Factory',
      'Majestic', 'City Railway Station', 'Magadi Road', 'Hosahalli'
    ],
    chennai: [
      'Airport', 'Meenambakkam', 'Nanganallur Road', 'Alandur',
      'St. Thomas Mount', 'Guindy', 'Little Mount', 'Saidapet',
      'Nandanam', 'Koyambedu', 'CMBT', 'Arumbakkam'
    ],
    hyderabad: [
      'Miyapur', 'JNTU College', 'KPHB Colony', 'Kukatpally',
      'Balanagar', 'Moosapet', 'Bharat Nagar', 'Erragadda',
      'ESI Hospital', 'SR Nagar', 'Ameerpet', 'Punjagutta'
    ],
    kolkata: [
      'Dumdum', 'Belgachia', 'Shyama Charan', 'Sovabazar',
      'Girish Park', 'Mahatma Gandhi Road', 'Central', 'Chandni Chowk',
      'Park Street', 'Maidan', 'Rabindra Sadan', 'Netaji Bhawan'
    ]
  };

  return fallbackStations[metroId] || [];
}

/**
 * Generate route combinations with fallback for metros without complete data
 */
export function generateMetroRouteCombinationsWithFallback(metroId: string): StationRoute[] {
  // First try to get routes from parsed data
  let routes = generateMetroRouteCombinations(metroId);
  
  // If no routes found, use fallback stations
  if (routes.length === 0) {
    const fallbackStations = getFallbackStations(metroId);
    
    if (fallbackStations.length > 0) {
      routes = [];
      for (let i = 0; i < fallbackStations.length; i++) {
        for (let j = 0; j < fallbackStations.length; j++) {
          if (i !== j) {
            const from = fallbackStations[i];
            const to = fallbackStations[j];
            const url = generateRouteUrl(metroId, from, to);
            
            routes.push({ from, to, url });
          }
        }
      }
    }
  }
  
  return routes;
}

/**
 * Get all metro IDs
 */
export function getAllMetroIds(): string[] {
  return metros.map(metro => metro.id);
}

/**
 * Calculate number of pages needed for a metro's sitemap
 */
export function calculateMetroSitemapPages(metroId: string, maxRoutesPerPage: number = 10000): number {
  const routes = generateMetroRouteCombinationsWithFallback(metroId);
  return Math.ceil(routes.length / maxRoutesPerPage);
}

/**
 * Get all paginated sitemap entries for all metros
 */
export function getAllPaginatedSitemapEntries(maxRoutesPerPage: number = 10000): Array<{ metroId: string; pageNumber: number; sitemapId: string }> {
  const entries: Array<{ metroId: string; pageNumber: number; sitemapId: string }> = [];
  
  for (const metro of metros) {
    const totalPages = calculateMetroSitemapPages(metro.id, maxRoutesPerPage);
    
    for (let page = 1; page <= totalPages; page++) {
      const sitemapId = `${metro.id}-${page}`;
      entries.push({
        metroId: metro.id,
        pageNumber: page,
        sitemapId
      });
    }
  }
  
  return entries;
}

/**
 * Get paginated routes for a specific metro and page
 */
export function getPaginatedMetroRoutes(metroId: string, pageNumber: number, maxRoutesPerPage: number = 10000): StationRoute[] {
  const allRoutes = generateMetroRouteCombinationsWithFallback(metroId);
  const startIndex = (pageNumber - 1) * maxRoutesPerPage;
  const endIndex = startIndex + maxRoutesPerPage;
  
  return allRoutes.slice(startIndex, endIndex);
}