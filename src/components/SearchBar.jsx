'use client';

import { useState, useEffect } from 'react';
import { metros } from '@/data/metros';
import { getAllStations } from '@/services/delhi-metro';

export default function SearchBar() {
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [selectedMetro, setSelectedMetro] = useState('');
  const [realDelhiStations, setRealDelhiStations] = useState([]);
  const [currentMetroStations, setCurrentMetroStations] = useState([]);
  const [hasDropdownData, setHasDropdownData] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Set client flag and load real Delhi metro stations
  useEffect(() => {
    setIsClient(true);
    const stations = getAllStations();
    // Sort stations alphabetically by name
    const sortedStations = stations.sort((a, b) => a.name.localeCompare(b.name));
    setRealDelhiStations(sortedStations);
  }, []);

  // Load stations for the selected metro system
  useEffect(() => {
    
    if (selectedMetro) {
      if (selectedMetro === 'delhi') {
        setCurrentMetroStations(realDelhiStations);
        setHasDropdownData(true);
      } else {
        // Debug effect to log stations state
        
        // Fetch metro data from API
        const fetchMetroStations = async () => {
          try {
            const response = await fetch(`/api/metro-data/${selectedMetro}`);
              ;
              
              if (response.ok) {
                const data = await response.json();
                
                
                // Check if we have metro station data (stations are directly in metroData)
                if (data.metroData && typeof data.metroData === 'object' && Object.keys(data.metroData).length > 0) {
                  
                // Convert station data to array format
                const stations = Object.entries(data.metroData).map(([id, station]) => ({
                  id,
                  name: station.name || id, // Fallback to id if name is missing
                  lines: Array.isArray(station.lines) ? station.lines : []
                })).filter(station => station.name); // Filter out stations without names
                
                // Sort stations alphabetically by name
                const sortedStations = stations.sort((a, b) => a.name.localeCompare(b.name));
                
                
                   
                   if (sortedStations.length > 0) {
                     setCurrentMetroStations(sortedStations);
                     setHasDropdownData(true);
                     
                   } else {
                     
                     setCurrentMetroStations([]);
                     setHasDropdownData(false);
                }
              } else {
                setCurrentMetroStations([]);
                setHasDropdownData(false);
              }
            } else {
              setCurrentMetroStations([]);
              setHasDropdownData(false);
            }
          } catch (error) {
            console.error('Error fetching metro stations for', selectedMetro, ':', error);
            setCurrentMetroStations([]);
            setHasDropdownData(false);
          }
        };
        
        fetchMetroStations();
      }
    } else {
      setCurrentMetroStations([]);
      setHasDropdownData(false);
    }
  }, [selectedMetro, realDelhiStations]);

  // Clear station selections when metro changes
  useEffect(() => {
    setFromStation('');
    setToStation('');
  }, [selectedMetro]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (selectedMetro && fromStation && toStation) {
      // Convert station names to URL-friendly format
      const fromStationSlug = fromStation.toLowerCase().replace(/\s+/g, '-');
      const toStationSlug = toStation.toLowerCase().replace(/\s+/g, '-');
      
      // Create route URL in format: /[metro]/[from-station-to-destination-station]
      const routeUrl = `/${selectedMetro}/${fromStationSlug}-to-${toStationSlug}`;
      
      // Navigate to the route page
      window.location.href = routeUrl;
    }
  };

  // Don't render form until client-side to prevent hydration mismatch
  if (!isClient) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 max-w-3xl mx-auto">
        <div className="space-y-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-3"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
          </div>
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 max-w-3xl mx-auto">
      <form onSubmit={handleSearch} className="space-y-6">
        {/* Metro Selection */}
        <div>
          <label htmlFor="metro" className="block text-sm font-medium text-gray-700 mb-3">
            🚇 Select Metro System
          </label>
          <select
            id="metro"
            value={selectedMetro}
            onChange={(e) => setSelectedMetro(e.target.value)}
            className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
            required
          >
            <option value="" className="text-gray-500">Choose a metro system...</option>
            {metros.map((metro) => (
              <option key={metro.id} value={metro.id} className="text-gray-800">
                {metro.name} - {metro.city}
              </option>
            ))}
          </select>
        </div>

        {/* From and To Stations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-3">
              📍 From Station
            </label>
            {hasDropdownData ? (
              <select
                id="from"
                value={fromStation}
                onChange={(e) => setFromStation(e.target.value)}
                className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                required
              >
                <option value="" className="text-gray-500">Select starting station...</option>
                {currentMetroStations.map((station) => (
                  <option key={station.id || station.name} value={station.name} className="text-gray-800">
                    {station.name} {station.lines && station.lines.length > 0 ? `(${station.lines.join(', ')})` : ''}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                id="from"
                value={fromStation}
                onChange={(e) => setFromStation(e.target.value)}
                placeholder={selectedMetro ? "Enter starting station" : "Select a metro system first"}
                className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                required
                disabled={!selectedMetro}
              />
            )}
          </div>
          
          <div>
            <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-3">
              🎯 To Station
            </label>
            {hasDropdownData ? (
              <select
                id="to"
                value={toStation}
                onChange={(e) => setToStation(e.target.value)}
                className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                required
              >
                <option value="" className="text-gray-500">Select destination station...</option>
                {currentMetroStations.map((station) => (
                  <option key={station.id || station.name} value={station.name} className="text-gray-800">
                    {station.name} {station.lines && station.lines.length > 0 ? `(${station.lines.join(', ')})` : ''}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                id="to"
                value={toStation}
                onChange={(e) => setToStation(e.target.value)}
                placeholder={selectedMetro ? "Enter destination station" : "Select a metro system first"}
                className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                required
                disabled={!selectedMetro}
              />
            )}
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-4 px-8 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white shadow-lg hover:shadow-xl"
        >
          <span className="flex items-center justify-center gap-2">
            🔍 Find Route & Fare
          </span>
        </button>
      </form>

      {/* Quick Tips */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600">
          💡 <strong className="text-gray-800">Tip:</strong> Select your metro system first, then enter station names for accurate results
        </p>
      </div>
    </div>
  );
}