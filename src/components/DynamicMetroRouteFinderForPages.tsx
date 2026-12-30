'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

interface ParsedMetroData {
  css: string;
  html: string;
  javascript: string;
  metroData: Record<string, any>;
  connections: Record<string, any>;
}

interface DynamicMetroRouteFinderForPagesProps {
  metroId: string;
  sourceStation?: string;
  destinationStation?: string;
  className?: string;
}

// Helper function to convert slug to readable station name
function slugToStationName(slug: string | undefined): string {
  if (!slug || typeof slug !== 'string') return 'Unknown Station';
  
  try {
    // Remove 'metro-station' suffix if present
    const cleanSlug = slug.replace(/-metro-station$/, '');
    return cleanSlug
      .split('-')
      .map(word => word && word.charAt(0).toUpperCase() + word.slice(1))
      .filter(word => word) // Remove empty strings
      .join(' ');
  } catch (error) {
    console.error('Error in slugToStationName:', error);
    return 'Unknown Station';
  }
}

// Helper function to find station key in metroData
function findStationKey(stationName: string, metroData: Record<string, any>): string | null {
  if (!stationName || !metroData || typeof stationName !== 'string') return null;
  
  try {
    // Convert station name to lowercase for comparison
    const lowerStationName = stationName.toLowerCase();
    
    // Common station name mappings for better matching
    const stationMappings: Record<string, string> = {
      'aiims': 'aiims',
      'barakhamba road': 'barakhamba_road',
      'barakhamba': 'barakhamba_road',
      'new delhi': 'newdelhi',
      'rajiv chowk': 'rajivchowk',
      'connaught place': 'rajivchowk',
      'cp': 'rajivchowk'
    };
    
    // Check direct mapping first
    if (stationMappings[lowerStationName]) {
      return stationMappings[lowerStationName];
    }
    
    // Try exact match first (convert to snake_case)
    const snakeCaseStation = lowerStationName.replace(/\s+/g, '_');
    if (metroData[snakeCaseStation]) return snakeCaseStation;
    
    // Try direct lowercase match
    if (metroData[lowerStationName]) return lowerStationName;
    
    // Try finding by station display name
    const nameMatch = Object.keys(metroData).find(key => {
      const station = metroData[key];
      return station?.name?.toLowerCase() === stationName.toLowerCase();
    });
    if (nameMatch) return nameMatch;
    
    // Try partial match on station names
    const partialNameMatch = Object.keys(metroData).find(key => {
      const station = metroData[key];
      const stationDisplayName = station?.name?.toLowerCase() || '';
      return stationDisplayName.includes(lowerStationName) || 
             lowerStationName.includes(stationDisplayName);
    });
    if (partialNameMatch) return partialNameMatch;
    
    // Try removing common words and matching
    const cleanStationName = stationName.replace(/\b(metro|station|junction|gate|road)\b/gi, '').trim();
    const cleanMatch = Object.keys(metroData).find(key => {
      const station = metroData[key];
      const cleanDisplayName = (station?.name || '').replace(/\b(metro|station|junction|gate|road)\b/gi, '').trim();
      return cleanDisplayName.toLowerCase() === cleanStationName.toLowerCase();
    });
    
    return cleanMatch || null;
  } catch (error) {
    console.error('Error in findStationKey:', error);
    return null;
  }
}

export default function DynamicMetroRouteFinderForPages({ 
  metroId, 
  sourceStation, 
  destinationStation, 
  className = '' 
}: DynamicMetroRouteFinderForPagesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metroData, setMetroData] = useState<ParsedMetroData | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [routeCalculated, setRouteCalculated] = useState(false);

  // Ensure component only renders on client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  const loadMetroData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      
      
      // Fetch metro data from API
      const response = await fetch(`/api/metro-data/${metroId}`);
      
      
      if (!response.ok) {
        throw new Error(`Failed to fetch metro data: ${response.statusText}`);
      }
      
      const data: ParsedMetroData = await response.json();
      setMetroData(data);
      
    } catch (err) {
      console.error('DynamicMetroRouteFinderForPages - Error loading metro data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load metro data');
    } finally {
      
      setIsLoading(false);
    }
  };

  useEffect(() => {
    
    loadMetroData();
    
    // Fallback: If component is still loading after 3 seconds, try again
    const fallbackTimer = setTimeout(() => {
      if (isLoading && !metroData && !error) {
        
        loadMetroData();
      }
    }, 3000);
    
    return () => clearTimeout(fallbackTimer);
  }, [metroId]);

  // Initialize metro route finder when data is loaded
  useEffect(() => {
    if (metroData && containerRef.current) {
      initializeMetroRouteFinder(metroData);
    }
  }, [metroData]);

  // Auto-populate and calculate route when stations are provided
  useEffect(() => {
    if (metroData && sourceStation && destinationStation && !routeCalculated) {
      setTimeout(() => {
        autoPopulateAndCalculateRoute();
      }, 500); // Give time for the component to fully initialize
    }
  }, [metroData, sourceStation, destinationStation, routeCalculated]);

  const autoPopulateAndCalculateRoute = () => {
    if (!metroData || !sourceStation || !destinationStation) return;
    
    try {
      const sourceStationName = slugToStationName(sourceStation);
      const destinationStationName = slugToStationName(destinationStation);
      
      
      
      // Ensure metroData.metroData exists before proceeding
      if (!metroData.metroData || typeof metroData.metroData !== 'object') {
        console.error('Invalid metroData structure:', metroData);
        return;
      }
      
      // Find matching station keys in metroData
      const sourceKey = findStationKey(sourceStationName, metroData.metroData);
      const destinationKey = findStationKey(destinationStationName, metroData.metroData);
      
      
      
      const sourceSelect = document.getElementById('source') as HTMLSelectElement;
      const destinationSelect = document.getElementById('destination') as HTMLSelectElement;
      
      if (sourceSelect && destinationSelect && sourceKey && destinationKey) {
        // Set the selected values
        sourceSelect.value = sourceKey;
        destinationSelect.value = destinationKey;
        
        // Trigger change events
        sourceSelect.dispatchEvent(new Event('change', { bubbles: true }));
        destinationSelect.dispatchEvent(new Event('change', { bubbles: true }));
        
        // Auto-calculate route
        setTimeout(() => {
          const findRouteButton = document.querySelector('button[onclick*="findRoute"], input[onclick*="findRoute"], .find-route-btn') as HTMLElement;
          if (findRouteButton) {
            findRouteButton.click();
            setRouteCalculated(true);
            
          } else {
            // Try to find and call the findRoute function directly
            if (typeof (window as any).findRoute === 'function') {
              (window as any).findRoute();
              setRouteCalculated(true);
              
            } else {
              
            }
          }
        }, 200);
      } else {
        
      }
    } catch (error) {
      console.error('Error auto-populating route:', error);
    }
  };

  const initializeMetroRouteFinder = (data: ParsedMetroData) => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Clear existing content
    container.innerHTML = '';
    
    // Remove any existing metro scripts and styles
    const existingScripts = document.querySelectorAll('script[data-metro-script-pages]');
    const existingStyles = document.querySelectorAll('style[data-metro-style-pages]');
    existingScripts.forEach(script => script.remove());
    existingStyles.forEach(style => style.remove());

    // Create and inject CSS
    const styleElement = document.createElement('style');
    styleElement.setAttribute('data-metro-style-pages', 'true');
    styleElement.textContent = data.css;
    document.head.appendChild(styleElement);

    // Inject HTML
    container.innerHTML = data.html;

    // Execute JavaScript in a safe context
    try {
      // Clear any existing metro functions for pages
      try {
        delete (window as any).metroDataPages;
        delete (window as any).connectionsPages;
        delete (window as any).populateDropdownsPages;
      } catch (e) {
        // Some properties might not be deletable, just set to undefined
        (window as any).metroDataPages = undefined;
        (window as any).connectionsPages = undefined;
        (window as any).populateDropdownsPages = undefined;
      }
      
      // Make metroData and connections available globally for the script
      (window as any).metroData = data.metroData;
      (window as any).connections = data.connections;
      
      
      
      // Execute the JavaScript code with proper cleanup
      const scriptElement = document.createElement('script');
      scriptElement.setAttribute('data-metro-script-pages', 'true');
      // Modify the JavaScript to expose functions globally
      let modifiedJS = data.javascript.replace(
        /function\s+populateDropdowns\s*\(\s*\)\s*\{/g,
        'window.populateDropdowns = function populateDropdowns() {'
      );
      
      // Also expose findRoute function globally
      modifiedJS = modifiedJS.replace(
        /function\s+findRoute\s*\([^)]*\)\s*\{/g,
        'window.findRoute = function findRoute(sourceId, destId) {'
      );
      
      scriptElement.textContent = modifiedJS;
      document.head.appendChild(scriptElement);
      
      // Wait a bit for the script to execute, then call populateDropdowns
      setTimeout(() => {
        try {
          const sourceSelect = document.getElementById('source');
          const destinationSelect = document.getElementById('destination');
          
          
          
          if (typeof (window as any).populateDropdowns === 'function') {
            
            (window as any).populateDropdowns();
            
            
            // Check if dropdowns were actually populated
            setTimeout(() => {
              const sourceOptions = sourceSelect?.children.length || 0;
              const destOptions = destinationSelect?.children.length || 0;
              
            }, 50);
          } else {
            console.error('populateDropdowns function not found for pages');
          }
        } catch (error) {
          console.error('Error calling populateDropdowns for pages:', error);
        }
      }, 100);
      
      // Initialize FAQ functionality if present
      setTimeout(() => {
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(question => {
          question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            question.classList.toggle('active');
            if (question.classList.contains('active')) {
              (answer as HTMLElement).style.maxHeight = (answer as HTMLElement).scrollHeight + 'px';
            } else {
              (answer as HTMLElement).style.maxHeight = 'null';
            }
          });
        });
      }, 200);
      
    } catch (error) {
      console.error('Error executing metro script for pages:', error);
      setError('Failed to initialize route finder functionality');
    }
  };

  // Prevent hydration mismatch by only rendering on client
  // Temporarily disabled to fix hydration issues
  // if (!isClient) {
  //   return (
  //     <div className={`metro-route-finder-loading ${className}`}>
  //       <div className="flex flex-col sm:flex-row items-center justify-center p-4 sm:p-8">
  //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  //         <span className="ml-0 sm:ml-3 mt-2 sm:mt-0 text-gray-600 text-sm sm:text-base text-center">Loading metro route finder...</span>
  //       </div>
  //     </div>
  //   );
  // }

  if (isLoading) {
    return (
      <div className={`metro-route-finder-loading ${className}`}>
        <div className="flex flex-col sm:flex-row items-center justify-center p-4 sm:p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-0 sm:ml-3 mt-2 sm:mt-0 text-gray-600 text-sm sm:text-base text-center">Loading metro route finder...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`metro-route-finder-error ${className}`}>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center">
            <div className="text-red-400 mr-0 sm:mr-3 mb-2 sm:mb-0">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="w-full">
              <h3 className="text-sm font-medium text-red-800">Error Loading Route Finder</h3>
              <p className="text-xs sm:text-sm text-red-700 mt-1 break-words">{error}</p>
            </div>
          </div>
          <div className="mt-4">
            <button
              onClick={loadMetroData}
              className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-md text-sm font-medium transition-colors w-full sm:w-auto"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`metro-route-finder ${className}`}>
      <div 
        ref={containerRef}
        className="metro-route-finder-container w-full max-w-full overflow-hidden"
        style={{
          width: '100%',
          maxWidth: '100%',
          overflow: 'hidden',
          minHeight: '300px'
        }}
      />
      <style jsx global>{`
        .metro-route-finder {
          box-sizing: border-box;
        }
        
        @media (max-width: 640px) {
          .metro-route-finder {
            padding: 0;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Fallback component for unsupported metros
export function MetroRouteFinderFallbackForPages({ metroName }: { metroName: string }) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
      <div className="flex items-center">
        <div className="text-yellow-400">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-yellow-800">Route Finder Coming Soon</h3>
          <p className="text-sm text-yellow-700 mt-1">
            The route finder for {metroName} is currently being developed. Please check back soon!
          </p>
        </div>
      </div>
    </div>
  );
}