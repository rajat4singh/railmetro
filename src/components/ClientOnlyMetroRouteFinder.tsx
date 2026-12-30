'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface ClientOnlyMetroRouteFinderProps {
  metroId: string;
  sourceStation?: string;
  destinationStation?: string;
  className?: string;
  /**
   * Route finder markup resolved on the server. When present the finder is
   * rendered in the first paint, so the block never collapses to zero height
   * and expand again after a client-side fetch.
   */
  initialHtml?: string;
}

interface MetroRouteFinderSource {
  html?: string;
  css?: string;
  javascript?: string;
  metroData?: any;
  connections?: any;
}

const ClientOnlyMetroRouteFinder: React.FC<ClientOnlyMetroRouteFinderProps> = ({
  metroId,
  sourceStation,
  destinationStation,
  className = '',
  initialHtml
}) => {
  const isServerRendered = typeof initialHtml === 'string' && initialHtml.length > 0;

  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(!isServerRendered);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<MetroRouteFinderSource | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoPopulateRef = useRef<() => void>(() => {});

  useEffect(() => {
    setMounted(true);
  }, []);

  const loadMetroData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(`/api/metro-data/${metroId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch metro data: ${response.statusText}`);
      }

      const data = await response.json();
      setSource(data);

    } catch (loadError) {
      console.error('ClientOnlyMetroRouteFinder - Error loading metro data:', loadError);
      setError(`Failed to load metro data: ${loadError instanceof Error ? loadError.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (mounted) {
      loadMetroData();
    }
  }, [mounted, metroId]);

  const initializeMetroRouteFinder = (data: MetroRouteFinderSource) => {
    if (!containerRef.current) return;

    try {
      // Fallback path only: the server-rendered markup is already in place.
      if (!isServerRendered && data.html) {
        containerRef.current.innerHTML = data.html;
      }

      // Make metroData and connections global before the script runs
      (window as any).metroData = data.metroData;
      (window as any).connections = data.connections;

      let modifiedJS = (data.javascript || '').replace(
        /function\s+populateDropdowns\s*\(\s*\)\s*\{/g,
        'window.populateDropdowns = function populateDropdowns() {'
      );

      modifiedJS = modifiedJS.replace(
        /function\s+findRoute\s*\([^)]*\)\s*\{/g,
        'window.findRoute = function findRoute(sourceId, destId) {'
      );

      const scriptElement = document.createElement('script');
      scriptElement.textContent = modifiedJS;
      document.head.appendChild(scriptElement);

      // Wait for script to execute, then call populateDropdowns
      setTimeout(() => {
        if (typeof (window as any).populateDropdowns === 'function') {
          (window as any).populateDropdowns();

          // Auto-populate stations if provided
          setTimeout(() => {
            autoPopulateRef.current();
          }, 1000);
        } else {
          console.error('ClientOnlyMetroRouteFinder - populateDropdowns function not found');
        }
      }, 100);

    } catch (initError) {
      console.error('ClientOnlyMetroRouteFinder - Error initializing:', initError);
      setError('Failed to initialize route finder functionality');
    }
  };

  const autoPopulateStations = useCallback(() => {
    if (!sourceStation && !destinationStation) {
      return;
    }

    try {
      // Try different element ID patterns used by different metro systems
      let sourceSelect = document.getElementById('sourceStation') as HTMLSelectElement;
      let destSelect = document.getElementById('destinationStation') as HTMLSelectElement;

      // Fallback to alternative IDs used by some metro systems (like Chennai)
      if (!sourceSelect) {
        sourceSelect = document.getElementById('source') as HTMLSelectElement;
      }
      if (!destSelect) {
        destSelect = document.getElementById('destination') as HTMLSelectElement;
      }

      if (!sourceSelect || !destSelect) {
        setTimeout(() => autoPopulateRef.current(), 500);
        return;
      }

      if (sourceSelect.options.length <= 1 || destSelect.options.length <= 1) {
        setTimeout(() => autoPopulateRef.current(), 500);
        return;
      }

      // Helper function to convert slug to potential station names
      const slugToStationNames = (slug: string) => {
        if (!slug) return [];

        // Remove common suffixes
        const cleanSlug = slug.replace(/-metro-station$/, '').replace(/-station$/, '');

        // Generate variations including concatenated versions for Delhi metro
        const variations = [
          cleanSlug,
          cleanSlug.replace(/-/g, ' '),
          cleanSlug.replace(/-/g, ''), // For cases like 'rajiv-chowk' -> 'rajivchowk'
          cleanSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
          cleanSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(''),
          // Special handling for common Delhi metro patterns
          cleanSlug.replace(/new-delhi/g, 'newdelhi'),
          cleanSlug.replace(/rajiv-chowk/g, 'rajivchowk'),
        ];

        return [...new Set(variations)];
      };

      // Helper function to find best match
      const findBestMatch = (variations: string[], options: HTMLOptionElement[]) => {
        try {
          let bestMatch = null;
          let bestScore = 0;

          for (const option of options) {
            if (!option) continue;

            const optionText = (option.text || '').toLowerCase();
            const optionValue = (option.value || '').toLowerCase();

            for (const variation of variations) {
              if (!variation) continue;

              const varLower = variation.toLowerCase();

              // Exact match (highest priority)
              if (optionText === varLower || optionValue === varLower) {
                return option;
              }

              // Content inclusion scoring
              let score = 0;
              if (optionText.includes(varLower)) score += 3;
              if (optionValue.includes(varLower)) score += 3;

              // Reverse check for concatenated names
              if (varLower.includes(optionValue) && optionValue.length > 3) score += 4;
              if (varLower.includes(optionText.replace(/\s+/g, '')) && optionText.length > 3) score += 4;

              // Partial word matching
              try {
                const varWords = varLower.split(/\s+/).filter(w => w.length > 0);
                const optionWords = optionText.split(/\s+/).filter(w => w.length > 0);

                for (const varWord of varWords) {
                  for (const optionWord of optionWords) {
                    if (varWord === optionWord) score += 2;
                    else if (optionWord.includes(varWord) || varWord.includes(optionWord)) score += 1;
                  }
                }
              } catch (wordError) {
                console.warn('ClientOnlyMetroRouteFinder - Word matching error:', wordError);
              }

              if (score > bestScore) {
                bestScore = score;
                bestMatch = option;
              }
            }
          }

          return bestMatch;
        } catch (matchError) {
          console.error('ClientOnlyMetroRouteFinder - Error in findBestMatch:', matchError);
          return null;
        }
      };

      if (sourceStation && sourceSelect) {
        try {
          const sourceVariations = slugToStationNames(sourceStation);
          const sourceOptions = Array.from(sourceSelect.options).filter(opt => opt && opt.value && opt.value !== '');
          const sourceMatch = findBestMatch(sourceVariations, sourceOptions);

          if (sourceMatch && sourceMatch.value) {
            sourceSelect.value = sourceMatch.value;
          }
        } catch (sourceError) {
          console.error('ClientOnlyMetroRouteFinder - Error setting source station:', sourceError);
        }
      }

      if (destinationStation && destSelect) {
        try {
          const destVariations = slugToStationNames(destinationStation);
          const destOptions = Array.from(destSelect.options).filter(opt => opt && opt.value && opt.value !== '');
          const destMatch = findBestMatch(destVariations, destOptions);

          if (destMatch && destMatch.value) {
            destSelect.value = destMatch.value;
          }
        } catch (destinationError) {
          console.error('ClientOnlyMetroRouteFinder - Error setting destination station:', destinationError);
        }
      }

      // Trigger route finding if both stations are populated
      if (sourceStation && destinationStation && sourceSelect && destSelect) {
        try {
          const sourceValue = sourceSelect.value;
          const destValue = destSelect.value;

          if (sourceValue && destValue) {
            if (typeof (window as any).findRoute === 'function') {
              const result = (window as any).findRoute(sourceValue, destValue);

              // If global function exists, also try to call displayResults
              if (typeof (window as any).displayResults === 'function' && result) {
                (window as any).displayResults(result);
              }
            } else {
              // Fallback: trigger the Find Route button click with different possible IDs
              let findRouteBtn = document.getElementById('findRouteBtn') as HTMLButtonElement;

              // Try alternative button IDs if the first one doesn't exist
              if (!findRouteBtn) {
                findRouteBtn = document.getElementById('find-route-btn') as HTMLButtonElement;
              }
              if (!findRouteBtn) {
                findRouteBtn = document.getElementById('findRoute') as HTMLButtonElement;
              }

              if (findRouteBtn) {
                findRouteBtn.click();
              } else {
                setTimeout(() => {
                  let retryBtn = document.getElementById('findRouteBtn') as HTMLButtonElement;
                  if (!retryBtn) {
                    retryBtn = document.getElementById('find-route-btn') as HTMLButtonElement;
                  }
                  if (!retryBtn) {
                    retryBtn = document.getElementById('findRoute') as HTMLButtonElement;
                  }
                  if (retryBtn) {
                    retryBtn.click();
                  }
                }, 500);
              }
            }
          }
        } catch (routeError) {
          console.error('ClientOnlyMetroRouteFinder - Error triggering route finding:', routeError);
        }
      }

    } catch (populateError) {
      console.error('ClientOnlyMetroRouteFinder - Error auto-populating stations:', populateError);
    }
  }, [sourceStation, destinationStation]);

  autoPopulateRef.current = autoPopulateStations;

  // Attach the route finder script once the source data is available
  useEffect(() => {
    if (!mounted || !source) return;

    initializeMetroRouteFinder(source);
  }, [mounted, source]);

  // Inject the route finder stylesheet. The server-rendered path ships the CSS
  // inline next to the markup, so this only applies to the client-fetched
  // fallback.
  useEffect(() => {
    if (isServerRendered) return;

    const css = source?.css;
    if (!css) return;

    const styleElement = document.createElement('style');
    styleElement.textContent = css;
    document.head.appendChild(styleElement);

    return () => {
      styleElement.remove();
    };
  }, [isServerRendered, source]);

  // Auto-populate stations when props change
  useEffect(() => {
    if (!mounted) return;
    if (!source) return;
    if (!sourceStation && !destinationStation) return;

    // Delay auto-population to ensure DOM is ready
    const timer = setTimeout(() => {
      autoPopulateRef.current();
    }, 1000);

    return () => clearTimeout(timer);
  }, [sourceStation, destinationStation, source, mounted]);

  // Server-rendered markup: present in the first paint, no layout shift
  if (isServerRendered) {
    return (
      <div className={`metro-route-finder-wrapper ${className}`}>
        <div
          ref={containerRef}
          className="metro-route-finder-container"
          id="metro-route-finder-container"
          dangerouslySetInnerHTML={{ __html: initialHtml }}
        />
      </div>
    );
  }

  if (!mounted) {
    // Reserve a minimum box so the surrounding content does not jump when the
    // route finder is mounted.
    return (
      <div
        className={`metro-route-finder-wrapper ${className}`}
        style={{ minHeight: '320px' }}
        aria-hidden="true"
      />
    );
  }

  if (isLoading) {
    return (
      <div className={`metro-route-finder-loading ${className}`} style={{ minHeight: '320px' }}>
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
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a8.001 8.001 0 00-2.828 2.828M10 14v-4" clipRule="evenodd" />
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
    <div className={`metro-route-finder-wrapper ${className}`}>
      <div
        ref={containerRef}
        className="metro-route-finder-container"
        id="metro-route-finder-container"
      />
    </div>
  );
};

export default ClientOnlyMetroRouteFinder;
