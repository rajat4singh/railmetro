'use client';

import React, { useState, useEffect } from 'react';

interface Station {
  id: string;
  name: string;
  lines: string[];
}

interface AllPossibleRoutesProps {
  metroId: string;
  sourceStationId: string;
  sourceStationName: string;
  destinationStationId?: string;
  destinationStationName?: string;
  /**
   * Stations resolved on the server. When provided the grid renders in the
   * first paint instead of replacing a loading placeholder after a fetch,
   * which avoids a large layout shift.
   */
  initialStations?: Station[];
}

type TabType = 'alphabetical' | 'by-line';

const AllPossibleRoutes: React.FC<AllPossibleRoutesProps> = ({
  metroId,
  sourceStationId,
  sourceStationName,
  destinationStationId,
  destinationStationName,
  initialStations
}) => {
  const hasServerData = Array.isArray(initialStations);
  const [stations, setStations] = useState<Station[]>((initialStations ?? []).filter(s => s.id !== sourceStationId && s.name.toLowerCase() !== sourceStationName.toLowerCase()));
  const [loading, setLoading] = useState(!hasServerData);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('alphabetical');
  const [activeDestTab, setActiveDestTab] = useState<TabType>('alphabetical');

  useEffect(() => {
    if (hasServerData) return;

    const fetchStations = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/metro-data/${metroId}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch metro data: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.metroData && typeof data.metroData === 'object') {
          // Convert station data to array format and filter out the source station
          const stationList = Object.entries(data.metroData)
            .map(([id, station]: [string, any]) => ({
              id,
              name: station.name || id,
              lines: Array.isArray(station.lines) ? station.lines : []
            }))
            .filter(station => station.name && station.id !== sourceStationId && station.name.toLowerCase() !== sourceStationName.toLowerCase())
            .sort((a, b) => a.name.localeCompare(b.name));
          
          setStations(stationList);
        } else {
          throw new Error('Invalid metro data format');
        }
      } catch (err) {
        console.error('Error fetching stations:', err);
        setError(err instanceof Error ? err.message : 'Failed to load stations');
      } finally {
        setLoading(false);
      }
    };

    if (metroId && sourceStationId) {
      fetchStations();
    }
  }, [metroId, sourceStationId, hasServerData]);

  // Helper function to convert station name to URL slug
  const stationNameToSlug = (name: string): string => {
    return name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters except hyphens and spaces
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .trim();
  };

  // Helper function to get line colors for display
  const getLineColors = (lines: string[]): string => {
    const colorMap: { [key: string]: string } = {
      'Red': '#e53e3e',
      'Blue': '#3182ce',
      'Green': '#38a169',
      'Yellow': '#d69e2e',
      'Purple': '#805ad5',
      'Pink': '#d53f8c',
      'Orange': '#dd6b20',
      'Aqua': '#00b5d8',
      'Magenta': '#d53f8c',
      'Grey': '#718096',
      'Violet': '#805ad5'
    };
    
    return lines.map(line => colorMap[line] || '#718096').join(', ');
  };

  // Helper function to get filtered stations based on active tab
  const getFilteredStations = (): Station[] => {
    const base = stations.filter(s => s.id !== sourceStationId && s.name.toLowerCase() !== sourceStationName.toLowerCase());
    switch (activeTab) {
      case 'alphabetical':
        return [...base].sort((a, b) => a.name.localeCompare(b.name));
      case 'by-line':
        return [...base].sort((a, b) => {
          const aLines = a.lines.join(', ');
          const bLines = b.lines.join(', ');
          return aLines.localeCompare(bLines);
        });
      default:
        return [...base].sort((a, b) => a.name.localeCompare(b.name));
    }
  };

  // Helper function to get filtered stations for destination routes
  const getFilteredDestStations = (): Station[] => {
    const base = stations.filter(s => s.id !== destinationStationId && s.name.toLowerCase() !== destinationStationName.toLowerCase());
    switch (activeDestTab) {
      case 'alphabetical':
        return [...base].sort((a, b) => a.name.localeCompare(b.name));
      case 'by-line':
        return [...base].sort((a, b) => {
          const aLines = a.lines.join(', ');
          const bLines = b.lines.join(', ');
          return aLines.localeCompare(bLines);
        });
      default:
        return [...base].sort((a, b) => a.name.localeCompare(b.name));
    }
  };

  // Get unique lines for by-line grouping
  const getUniqueLines = (): string[] => {
    const allLines = stations.flatMap(station => station.lines);
    return [...new Set(allLines)].sort();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mt-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          All Possible Routes from {sourceStationName}
        </h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading stations...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mt-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          All Possible Routes from {sourceStationName}
        </h2>
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-700">Error: {error}</p>
        </div>
      </div>
    );
  }

  const filteredStations = getFilteredStations();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        All Possible Routes from {sourceStationName}
      </h2>
      <p className="text-gray-600 mb-6">
        Explore destinations from {sourceStationName}. Use tabs to browse stations by category.
      </p>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('alphabetical')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
              activeTab === 'alphabetical'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            A-Z
            <span className="ml-2 bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
              {stations.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('by-line')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
              activeTab === 'by-line'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            By Line
            <span className="ml-2 bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
              {getUniqueLines().length}
            </span>
          </button>
        </nav>
      </div>
      
      {stations.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No destination stations available.</p>
        </div>
      ) : (
        <>
          {/* Tab Content */}
          {activeTab === 'by-line' ? (
            // Group by line for by-line tab
            <div className="space-y-6">
              {getUniqueLines().map((line) => {
                const lineStations = stations.filter(station => station.lines.includes(line) && station.id !== sourceStationId && station.name.toLowerCase() !== sourceStationName.toLowerCase());
                return (
                  <div key={line} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <span
                        className="inline-block w-4 h-4 rounded mr-2"
                        style={{ backgroundColor: getLineColors([line]).split(',')[0] }}
                      ></span>
                      {line} Line ({lineStations.length} stations)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {lineStations.map((station) => {
                        const sourceSlug = stationNameToSlug(sourceStationName);
                        const destinationSlug = stationNameToSlug(station.name);
                        const routeUrl = `/${metroId}/${sourceSlug}-to-${destinationSlug}`;
                        
                        return (
                          <a
                            key={station.id}
                            href={routeUrl}
                            className="block p-3 border border-gray-100 rounded-md hover:border-blue-300 hover:shadow-sm transition-all duration-200 group"
                          >
                            <div className="flex flex-col">
                              <h4 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors duration-200 text-sm">
                                {station.name}
                              </h4>
                              <div className="mt-1 text-xs text-gray-500 group-hover:text-blue-500 transition-colors duration-200">
                                View Route →
                              </div>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            // Regular grid for other tabs
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStations.map((station) => {
                const sourceSlug = stationNameToSlug(sourceStationName);
                const destinationSlug = stationNameToSlug(station.name);
                const routeUrl = `/${metroId}/${sourceSlug}-to-${destinationSlug}`;
                
                return (
                  <a
                    key={station.id}
                    href={routeUrl}
                    className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
                  >
                    <div className="flex flex-col">
                      <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
                        {station.name}
                      </h3>
                      {station.lines.length > 0 && (
                        <div className="mt-2">
                          <div className="flex flex-wrap gap-1">
                            {station.lines.map((line) => (
                              <span
                                key={line}
                                className="inline-block px-2 py-1 text-xs font-medium text-white rounded"
                                style={{ backgroundColor: getLineColors([line]).split(',')[0] }}
                              >
                                {line} Line
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="mt-2 text-sm text-gray-500 group-hover:text-blue-500 transition-colors duration-200">
                        View Route →
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
          

        </>
      )}
      
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-sm text-blue-700">
          <strong>Tip:</strong> Each route link shows detailed directions, travel time, fare information, and the complete path from {sourceStationName} to your chosen destination.
        </p>
      </div>

      {/* Routes FROM destination station */}
      {destinationStationId && destinationStationName && (
        <div className="mt-8 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            All Possible Routes from {destinationStationName}
          </h2>
          <p className="text-gray-600 mb-6">
            Explore destinations from {destinationStationName}. Use tabs to browse stations by category.
          </p>
          
          {/* Tab Navigation for destination routes */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveDestTab('alphabetical')}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeDestTab === 'alphabetical'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                A-Z
                <span className="ml-2 bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
                  {stations.length}
                </span>
              </button>
              <button
                onClick={() => setActiveDestTab('by-line')}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeDestTab === 'by-line'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                By Line
                <span className="ml-2 bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs">
                  {getUniqueLines().length}
                </span>
              </button>
            </nav>
          </div>
          
          {stations.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No destination stations available.</p>
            </div>
          ) : (
            <>
              {/* Tab Content for destination routes */}
              {activeDestTab === 'by-line' ? (
                // Group by line for by-line tab
                <div className="space-y-6">
                  {getUniqueLines().map((line) => {
                    const lineStations = stations.filter(station => station.lines.includes(line) && station.id !== destinationStationId);
                    return (
                      <div key={line} className="border border-gray-200 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <span
                            className="inline-block w-4 h-4 rounded mr-2"
                            style={{ backgroundColor: getLineColors([line]).split(',')[0] }}
                          ></span>
                          {line} Line ({lineStations.length} stations)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {lineStations.map((station) => {
                            const sourceSlug = stationNameToSlug(destinationStationName);
                            const destinationSlug = stationNameToSlug(station.name);
                            const routeUrl = `/${metroId}/${sourceSlug}-to-${destinationSlug}`;
                            
                            return (
                              <a
                                key={station.id}
                                href={routeUrl}
                                className="block p-3 border border-gray-100 rounded-md hover:border-green-300 hover:shadow-sm transition-all duration-200 group"
                              >
                                <div className="flex flex-col">
                                  <h4 className="font-medium text-gray-800 group-hover:text-green-600 transition-colors duration-200 text-sm">
                                    {station.name}
                                  </h4>
                                  <div className="mt-1 text-xs text-gray-500 group-hover:text-green-500 transition-colors duration-200">
                                    View Route →
                                  </div>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                // Regular grid for other tabs
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {getFilteredDestStations().filter(station => station.id !== destinationStationId).map((station) => {
                    const sourceSlug = stationNameToSlug(destinationStationName);
                    const destinationSlug = stationNameToSlug(station.name);
                    const routeUrl = `/${metroId}/${sourceSlug}-to-${destinationSlug}`;
                    
                    return (
                      <a
                        key={station.id}
                        href={routeUrl}
                        className="block p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:shadow-md transition-all duration-200 group"
                      >
                        <div className="flex flex-col">
                          <h3 className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors duration-200">
                            {station.name}
                          </h3>
                          {station.lines.length > 0 && (
                            <div className="mt-2">
                              <div className="flex flex-wrap gap-1">
                                {station.lines.map((line) => (
                                  <span
                                    key={line}
                                    className="inline-block px-2 py-1 text-xs font-medium text-white rounded"
                                    style={{ backgroundColor: getLineColors([line]).split(',')[0] }}
                                  >
                                    {line} Line
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          <div className="mt-2 text-sm text-gray-500 group-hover:text-green-500 transition-colors duration-200">
                            View Route →
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
              

            </>
          )}
          
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-700">
              <strong>Tip:</strong> Each route link shows detailed directions, travel time, fare information, and the complete path from {destinationStationName} to your chosen destination.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPossibleRoutes;