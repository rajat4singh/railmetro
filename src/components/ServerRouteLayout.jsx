import React from 'react';

export default function ServerRouteLayout({
  children,
  route,
  metro,
  className = ''
}) {
  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      {/* Mobile View */}
      <div className="block md:hidden">
        <div className="max-w-sm mx-auto bg-white relative shadow-2xl overflow-hidden min-h-screen">
          {/* Status Bar */}
          <div className="h-11 bg-black text-white flex justify-between items-center px-5 text-sm font-semibold">
            <span>9:41</span>
            <span>{metro?.name || 'Metro'}</span>
            <span>100%</span>
          </div>
          
          {/* App Header */}
          {route && (
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 text-center">
              <h1 className="text-lg font-bold mb-1">
                {route.from} → {route.to}
              </h1>
              {route.fromHindi && route.toHindi && (
                <h2 className="text-sm opacity-90 font-normal">
                  {route.fromHindi} से {route.toHindi}
                </h2>
              )}
            </div>
          )}
          
          {/* Main Content */}
          <div className="overflow-y-auto px-5 pb-5" style={{ height: 'calc(100vh - 120px)' }}>
            {children}
          </div>
        </div>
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