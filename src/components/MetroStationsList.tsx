'use client';

import React, { useState, useEffect } from 'react';

interface Station {
  id: string;
  name: string;
  lines: string[];
}

interface MetroStationsListProps {
  metroId: string;
  className?: string;
}

const MetroStationsList: React.FC<MetroStationsListProps> = ({
  metroId,
  className = ''
}) => {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchStations = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/metro-data/${metroId}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch metro data: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.metroData && typeof data.metroData === 'object') {
          // Convert station data to array format
          const stationList = Object.entries(data.metroData)
            .map(([id, station]: [string, any]) => ({
              id,
              name: station.name || id,
              lines: Array.isArray(station.lines) ? station.lines : []
            }))
            .filter(station => station.name)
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

    if (metroId) {
      fetchStations();
    }
  }, [metroId]);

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

  // Filter stations based on search term
  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Metro Stations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg p-4 h-24"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${className}`}>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Metro Stations</h2>
          <div className="text-center py-8">
            <div className="text-red-500 mb-2">⚠️</div>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">
            All Metro Stations ({stations.length})
          </h2>
          
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search stations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {filteredStations.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">🔍</div>
            <p className="text-gray-600">
              {searchTerm ? `No stations found matching "${searchTerm}"` : 'No stations available'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredStations.map((station) => {
              const stationSlug = stationNameToSlug(station.name);
              
              return (
                <div
                  key={station.id}
                  className="group block bg-gray-50 hover:bg-blue-50 rounded-lg p-4 transition-all duration-200 hover:shadow-md border border-gray-200 hover:border-blue-300 cursor-default"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 truncate">
                        {station.name}
                      </h3>
                      
                      {station.lines.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {station.lines.map((line, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                              style={{
                                backgroundColor: getLineColors([line]).split(',')[0] + '20',
                                color: getLineColors([line]).split(',')[0]
                              }}
                            >
                              {line}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="ml-2 flex-shrink-0">
                      <svg
                        className="h-4 w-4 text-gray-400 group-hover:text-blue-500 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MetroStationsList;