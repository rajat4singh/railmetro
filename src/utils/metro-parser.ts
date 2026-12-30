import fs from 'fs';
import path from 'path';

export interface ParsedMetroData {
  css: string;
  html: string;
  javascript: string;
  metroData: any;
  connections: any;
}

export interface MetroStationData {
  [key: string]: {
    name: string;
    lines: string[];
    isDMRC?: boolean;
  };
}

export interface MetroConnectionData {
  [key: string]: {
    [key: string]: string[];
  };
}

/**
 * Count the `<div>` elements that are still open in a fragment.
 *
 * `<script>` and `<style>` hold raw text, so tags inside them are literal
 * content and must not be counted.
 */
function countUnclosedDivs(fragment: string): number {
  let depth = 0;
  const tagRe = /<(\/?)(div|script|style)\b([^>]*?)(\/?)>/gi;
  let match: RegExpExecArray | null;

  while ((match = tagRe.exec(fragment)) !== null) {
    const tag = match[2].toLowerCase();
    const isClosing = match[1] === '/';

    if (tag === 'script' || tag === 'style') {
      if (isClosing) continue;
      const closeIndex = fragment.toLowerCase().indexOf(`</${tag}`, tagRe.lastIndex);
      if (closeIndex === -1) break;
      tagRe.lastIndex = closeIndex;
      continue;
    }

    if (match[4] === '/') continue;
    depth += isClosing ? -1 : 1;
  }

  return Math.max(0, depth);
}

/**
 * Extract the route finder container markup as a complete, balanced element.
 *
 * The source files look like:
 *   <div class="wrapper"><div class="container"> ...markup... <script>...</script>
 * and the container divs are never closed in the source file. A naive regex
 * therefore yields unbalanced markup, which the browser happens to repair when
 * it is injected with `innerHTML` - but that repair does not happen when the
 * markup is rendered inline in the server response, where an unclosed div
 * would swallow the rest of the page. The missing closing tags are added here.
 */
function extractContainerHtml(content: string): string {
  const htmlMatch = content.match(/<div class="(?:wrapper|container)"[^>]*>([\s\S]*?)<\/div>\s*<script>/i);
  if (!htmlMatch) return '';

  const containerClass = content.match(/<div class="(wrapper|container)"/i)?.[1] || 'container';
  const opening = `<div class="${containerClass}">`;
  const inner = htmlMatch[1];

  // Raw text blocks are handled separately by the client, so keep them out of
  // the server rendered markup.
  const cleaned = inner
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  const open = opening + cleaned;
  const missing = countUnclosedDivs(open);

  return open + '</div>'.repeat(missing);
}

/**
 * Parse metro source code file and extract components
 */
export function parseMetroSourceFile(metroId: string): ParsedMetroData | null {
  try {
    const filePath = path.join(process.cwd(), 'metro-database', getMetroFolderName(metroId), `${metroId}-metro-source-code.txt`);
    
    if (!fs.existsSync(filePath)) {
      console.error(`Metro source file not found: ${filePath}`);
      return null;
    }
    
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Extract CSS (between <style> tags)
    const cssMatch = content.match(/<style>([\s\S]*?)<\/style>/i);
    const css = cssMatch ? cssMatch[1].trim() : '';
    
    // Extract HTML (the route finder container, with balanced markup)
    const html = extractContainerHtml(content);
    
    // Extract JavaScript (between <script> tags)
    const jsMatch = content.match(/<script>([\s\S]*?)<\/script>/i);
    let javascript = jsMatch ? jsMatch[1].trim() : '';
    
    // Expose findRoute function globally if it exists
    if (javascript.includes('function findRoute(sourceId, destId)')) {
      javascript = javascript.replace(
        /        function findRoute\(sourceId, destId\)/,
        '        window.findRoute = function findRoute(sourceId, destId)'
      );
    }
    
    // Extract metro data object from JavaScript
    const metroData = extractMetroData(javascript);
    const connections = extractConnections(javascript);
    
    return {
      css,
      html,
      javascript,
      metroData,
      connections: connections || {} // Provide empty object if connections is null
    };
  } catch (error) {
    console.error(`Error parsing metro source file for ${metroId}:`, error);
    return null;
  }
}

/**
 * Extract metro station data from JavaScript code
 */
function extractMetroData(javascript: string): MetroStationData | null {
  try {
    // Try multiple patterns to find station data
    let stationsMatch = null;
    let stationsCode = '';
    
    // Pattern 1: const finalStations = { ... };
    stationsMatch = javascript.match(/const finalStations = \{([\s\S]*?)\};/i);
    if (stationsMatch) {
      stationsCode = stationsMatch[1];
    } else {
      // Pattern 2: stations: { ... }
      stationsMatch = javascript.match(/stations:\s*\{([\s\S]*?)\}\s*,\s*lines:/i);
      if (stationsMatch) {
        stationsCode = stationsMatch[1];
      } else {
        // Pattern 3: var stations = { ... }
        stationsMatch = javascript.match(/var stations = \{([\s\S]*?)\};/i);
        if (stationsMatch) {
          stationsCode = stationsMatch[1];
        }
      }
    }
    
    if (!stationsCode) {
      
      return null;
    }
    
    const stations: MetroStationData = {};
    
    // Parse each station entry - handle both quoted and unquoted keys
    const stationMatches = stationsCode.matchAll(/(["']?)([^"'\s:,{}]+)\1:\s*\{([\s\S]*?)\}/g);
    
    for (const match of stationMatches) {
      const stationId = match[2];
      const stationData = match[3];
      
      // Extract name - handle both quoted and unquoted values
      const nameMatch = stationData.match(/name:\s*["']([^"']+)["']/i);
      const name = nameMatch ? nameMatch[1] : stationId;
      
      // Extract lines - handle various formats
      const linesMatch = stationData.match(/lines:\s*\[([^\]]+)\]/i);
      let lines: string[] = [];
      if (linesMatch) {
        lines = linesMatch[1].split(',').map(line => line.trim().replace(/["']/g, ''));
      }
      
      // Extract isDMRC
      const isDMRCMatch = stationData.match(/isDMRC:\s*(true|false)/i);
      const isDMRC = isDMRCMatch ? isDMRCMatch[1] === 'true' : true;
      
      stations[stationId] = {
        name,
        lines,
        isDMRC
      };
    }
    
    return stations;
  } catch (error) {
    console.error('Error extracting metro data:', error);
    return null;
  }
}

/**
 * Extract connection data from JavaScript code
 */
function extractConnections(javascript: string): MetroConnectionData | null {
  try {
    // Try multiple patterns to find connections data
    let connectionsMatch = null;
    let connectionsCode = '';
    
    // Pattern 1: const connections = { ... };
    connectionsMatch = javascript.match(/const connections = \{([\s\S]*?)\};/i);
    if (connectionsMatch) {
      connectionsCode = connectionsMatch[1];
    } else {
      // Pattern 2: var connections = { ... }
      connectionsMatch = javascript.match(/var connections = \{([\s\S]*?)\};/i);
      if (connectionsMatch) {
        connectionsCode = connectionsMatch[1];
      } else {
        // Pattern 3: connections: { ... }
        connectionsMatch = javascript.match(/connections:\s*\{([\s\S]*?)\}/i);
        if (connectionsMatch) {
          connectionsCode = connectionsMatch[1];
        }
      }
    }
    
    if (connectionsCode) {
      const connections: MetroConnectionData = {};
      
      // Parse each connection entry - handle both quoted and unquoted keys
      const connectionMatches = connectionsCode.matchAll(/(["']?)([^"'\s:,{}]+)\1:\s*\{([\s\S]*?)\}(?=\s*,\s*["']?[^"'\s:,{}]+["']?\s*:|\s*\})/g);
      
      for (const match of connectionMatches) {
        const stationId = match[2];
        const connectionData = match[3];
        
        connections[stationId] = {};
        
        // Parse each line connection - handle both quoted and unquoted keys
        const lineMatches = connectionData.matchAll(/(["']?)([^"'\s:,{}\[\]]+)\1:\s*\[([^\]]+)\]/g);
        
        for (const lineMatch of lineMatches) {
          const line = lineMatch[2];
          const stationsStr = lineMatch[3];
          const stationsList = stationsStr.split(',').map(s => s.trim().replace(/["']/g, ''));
          connections[stationId][line] = stationsList;
        }
      }
      
      return connections;
    }
    
    // If no connections object found, try to extract from lines object
    const linesMatch = javascript.match(/const lines = \{([\s\S]*?)\};/i);
    if (linesMatch) {
      return extractConnectionsFromLines(linesMatch[1]);
    }
    
    
    return null;
  } catch (error) {
    console.error('Error extracting connections:', error);
    return null;
  }
}

/**
 * Extract connections from lines object (used by some metro implementations)
 */
function extractConnectionsFromLines(linesCode: string): MetroConnectionData | null {
  try {
    const connections: MetroConnectionData = {};
    
    // Parse each line entry
    const lineMatches = linesCode.matchAll(/(["']?)([^"'\s:,{}]+)\1:\s*\{([\s\S]*?)\}(?=\s*,\s*["']?[^"'\s:,{}]+["']?\s*:|\s*\})/g);
    
    for (const match of lineMatches) {
      const lineId = match[2];
      const lineData = match[3];
      
      // Extract stations array from line data
      const stationsMatch = lineData.match(/stations:\s*\[([^\]]+)\]/i);
      if (stationsMatch) {
        const stationsStr = stationsMatch[1];
        const stations = stationsStr.split(',').map(s => s.trim().replace(/["']/g, ''));
        
        // Create connections for each station
        stations.forEach((stationId, index) => {
          if (!connections[stationId]) {
            connections[stationId] = {};
          }
          
          const connectedStations: string[] = [];
          
          // Add previous station
          if (index > 0) {
            connectedStations.push(stations[index - 1]);
          }
          
          // Add next station
          if (index < stations.length - 1) {
            connectedStations.push(stations[index + 1]);
          }
          
          connections[stationId][lineId] = connectedStations;
        });
      }
    }
    
    return Object.keys(connections).length > 0 ? connections : null;
  } catch (error) {
    console.error('Error extracting connections from lines:', error);
    return null;
  }
}

/**
 * Get the folder name for a metro ID
 */
function getMetroFolderName(metroId: string): string {
  const folderMap: { [key: string]: string } = {
    'delhi': 'Delhi',
    'mumbai': 'Mumbai',
    'bangalore': 'Bangalore',
    'chennai': 'Chennai',
    'kolkata': 'Kolkata',
    'hyderabad': 'Hyderabad',
    'pune': 'Pune',
    'kochi': 'Kochi',
    'jaipur': 'Jaipur',
    'lucknow': 'Lucknow',
    'ahmedabad': 'Ahmedabad',
    'kanpur': 'Kanpur',
    'nagpur': 'Nagpur',
    'bhopal': 'Bhopal',
    'agra': 'Agra',
    'noida': 'Noida',
    'patna': 'Patna',
    'surat': 'Surat'
  };
  
  return folderMap[metroId] || metroId.charAt(0).toUpperCase() + metroId.slice(1);
}

export interface MetroStationListItem {
  id: string;
  name: string;
  lines: string[];
}

/**
 * Cache of parsed metro source files.
 *
 * The source files are static, so parsing them once per process avoids
 * re-reading and re-parsing a ~40KB file on every request.
 */
const parsedMetroCache = new Map<string, ParsedMetroData>();

/**
 * Parse a metro source file with the responsive CSS already applied.
 * Returns null when the metro does not exist.
 */
export function getMetroRouteFinderData(metroId: string): ParsedMetroData | null {
  const cached = parsedMetroCache.get(metroId);
  if (cached) return cached;

  const parsed = parseMetroSourceFile(metroId);
  if (!parsed) return null;

  const optimized: ParsedMetroData = {
    ...parsed,
    css: optimizeMetroCSS(parsed.css),
  };

  parsedMetroCache.set(metroId, optimized);
  return optimized;
}

/**
 * Build the sorted station list for a metro, optionally excluding one station.
 *
 * Used to render the "All Possible Routes" grid during SSR so the markup is
 * present in the first paint and the client never has to swap a loading
 * placeholder for the real list.
 */
export function getStationList(
  metroId: string,
  excludeStationId?: string
): MetroStationListItem[] {
  const parsed = getMetroRouteFinderData(metroId);
  if (!parsed?.metroData || typeof parsed.metroData !== 'object') return [];

  return Object.entries(parsed.metroData)
    .map(([id, station]: [string, any]) => ({
      id,
      name: station?.name || id,
      lines: Array.isArray(station?.lines) ? station.lines : []
    }))
    .filter((station) => station.name && station.id !== excludeStationId)
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Get all available metro IDs from the database
 */
export function getAvailableMetroIds(): string[] {
  try {
    const metroDbPath = path.join(process.cwd(), 'metro-database');
    if (!fs.existsSync(metroDbPath)) {
      return [];
    }
    
    const folders = fs.readdirSync(metroDbPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name.toLowerCase());
    
    return folders;
  } catch (error) {
    console.error('Error getting available metro IDs:', error);
    return [];
  }
}

/**
 * Optimize CSS for responsive design
 */
export function optimizeMetroCSS(css: string): string {
  // Remove comments and excessive whitespace while preserving structure
  let optimized = css
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\s*{\s*/g, '{') // Clean up opening braces
    .replace(/;\s*}/g, '}') // Remove unnecessary semicolons before closing braces
    .replace(/}\s*/g, '}') // Clean up closing braces
    .replace(/;\s*/g, ';') // Clean up semicolons
    .replace(/\s*,\s*/g, ',') // Clean up commas in selectors
    .replace(/\s+/g, ' ') // Collapse multiple spaces
    .trim();

  // Add comprehensive responsive design enhancements
  const responsiveCSS = `
    /* Metro Route Finder Responsive Enhancements */
    .metro-route-finder {
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
    }
    
    /* Mobile First Approach */
    @media (max-width: 768px) {
      .metro-container, .route-finder-container {
        padding: 15px !important;
        margin: 10px 0 !important;
      }
      
      .station-input, .station-dropdown, select {
        width: 100% !important;
        margin-bottom: 15px !important;
        padding: 12px !important;
        font-size: 16px !important;
        border-radius: 8px !important;
      }
      
      .find-route-btn, button[type="submit"] {
        width: 100% !important;
        padding: 15px !important;
        font-size: 16px !important;
        margin-top: 10px !important;
      }
      
      .route-result, .result-container {
        font-size: 14px !important;
        padding: 15px !important;
        margin-top: 15px !important;
      }
      
      .visual-route, .visualRouteContainer {
        overflow-x: auto !important;
        white-space: nowrap !important;
        padding: 10px !important;
        margin: 15px 0 !important;
      }
      

      
      .line-segment {
        min-width: 30px !important;
        height: 4px !important;
      }
    }
    
    @media (max-width: 480px) {
      .metro-container, .route-finder-container {
        padding: 10px !important;
        margin: 5px 0 !important;
      }
      
      .route-steps, .route-info {
        flex-direction: column !important;
        align-items: stretch !important;
      }
      
      .station-input, .station-dropdown {
        font-size: 14px !important;
        padding: 10px !important;
      }
      
      .route-result {
        font-size: 12px !important;
        line-height: 1.4 !important;
      }
      
      .visual-route {
        font-size: 10px !important;
      }
      

    }
    
    /* Tablet Styles */
    @media (min-width: 769px) and (max-width: 1024px) {
      .metro-container {
        padding: 20px !important;
      }
      
      .station-input, .station-dropdown {
        width: 48% !important;
        display: inline-block !important;
        margin-right: 2% !important;
      }
      
      .find-route-btn {
        width: auto !important;
        padding: 12px 30px !important;
      }
    }
    
    /* Ensure touch-friendly interactions */
    @media (hover: none) and (pointer: coarse) {
      .station-dropdown option, .station-input {
        padding: 15px !important;
        font-size: 16px !important;
      }
      
      button, .find-route-btn {
        min-height: 44px !important;
        padding: 12px 20px !important;
      }
    }
  `;

  return optimized + responsiveCSS;
}