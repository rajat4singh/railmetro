'use client';

import React from 'react';

// Status Bar Component
function StatusBar({ time = '9:41', title = 'Delhi Metro', battery = '100%' }) {
  return (
    <div className="h-11 bg-black text-white flex justify-between items-center px-5 text-sm font-semibold">
      <span>{time}</span>
      <span>{title}</span>
      <span>{battery}</span>
    </div>
  );
}

// App Header Component
function AppHeader({ from, to, fromHindi, toHindi }) {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 text-center">
      <h1 className="text-lg font-bold mb-1">
        {from} → {to}
      </h1>
      {fromHindi && toHindi && (
        <h2 className="text-sm opacity-90 font-normal">
          {fromHindi} से {toHindi}
        </h2>
      )}
    </div>
  );
}

// Search Section Component
function SearchSection({ from, to, onSwap, onSearch, isReadonly = true }) {
  return (
    <div className="p-4 bg-white border-b border-gray-200">
      <div className="flex items-center gap-2.5 mb-3">
        <input
          type="text"
          className="flex-1 bg-gray-50 border-none p-3 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={from}
          readOnly={isReadonly}
        />
        <button
          onClick={onSwap}
          className="bg-blue-600 text-white border-none w-9 h-9 rounded-full text-lg cursor-pointer hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Swap stations"
        >
          ⇅
        </button>
        <input
          type="text"
          className="flex-1 bg-gray-50 border-none p-3 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={to}
          readOnly={isReadonly}
        />
      </div>
      <button
        onClick={onSearch}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none p-3 rounded-lg text-base font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Find Route
      </button>
    </div>
  );
}

// Main Mobile Container
export default function RouteFinderLayout({
  children,
  route,
  metro,
  onSwap,
  onSearch,
  showSearch = true,
  className = ''
}) {
  return (
    <div className={`max-w-sm mx-auto bg-white relative shadow-2xl overflow-hidden min-h-screen ${className}`}>
      {/* Status Bar */}
      <StatusBar title={metro?.name || 'Metro'} />
      
      {/* App Header */}
      {route && (
        <AppHeader
          from={route.from}
          to={route.to}
          fromHindi={route.fromHindi}
          toHindi={route.toHindi}
        />
      )}
      
      {/* Search Section */}
      {showSearch && route && (
        <SearchSection
          from={route.from}
          to={route.to}
          onSwap={onSwap}
          onSearch={onSearch}
        />
      )}
      
      {/* Main Content */}
      <div className="overflow-y-auto px-5 pb-5" style={{ height: showSearch ? 'calc(100vh - 200px)' : 'calc(100vh - 120px)' }}>
        {children}
      </div>
    </div>
  );
}

// Desktop Wrapper for larger screens
export function ResponsiveRouteLayout({ children, ...props }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile View */}
      <div className="block md:hidden">
        <RouteFinderLayout {...props}>
          {children}
        </RouteFinderLayout>
      </div>
      
      {/* Desktop View */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="glass-card p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// Export individual components for reuse
export { StatusBar, AppHeader, SearchSection };