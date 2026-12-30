import React from 'react';

// Base Skeleton Component
function Skeleton({ className = '', width = 'w-full', height = 'h-4', rounded = true }) {
  return (
    <div 
      className={`bg-gray-200 animate-pulse ${width} ${height} ${rounded ? 'rounded' : ''} ${className}`}
    />
  );
}

// Route Header Skeleton
export function RouteHeaderSkeleton() {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-4 text-center">
      <div className="h-5 bg-white/20 rounded mb-2 mx-8 animate-pulse"></div>
      <div className="h-4 bg-white/20 rounded mx-12 animate-pulse"></div>
    </div>
  );
}

// Search Section Skeleton
export function SearchSectionSkeleton() {
  return (
    <div className="p-4 bg-white border-b border-gray-200">
      <div className="flex items-center gap-2.5 mb-3">
        <div className="flex-1 bg-gray-200 h-12 rounded-lg animate-pulse"></div>
        <div className="w-9 h-9 bg-gray-200 rounded-full animate-pulse"></div>
        <div className="flex-1 bg-gray-200 h-12 rounded-lg animate-pulse"></div>
      </div>
      <div className="w-full bg-gray-200 h-12 rounded-lg animate-pulse"></div>
    </div>
  );
}

// Quick Info Cards Skeleton
export function QuickInfoCardsSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-2 my-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="bg-gray-50 p-2.5 rounded-lg text-center border-l-2 border-gray-200">
          <div className="h-4 bg-gray-200 rounded mb-1 animate-pulse"></div>
          <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
        </div>
      ))}
    </div>
  );
}

// Route Steps Skeleton
export function RouteStepsSkeleton() {
  return (
    <div className="mb-4">
      <div className="h-5 bg-gray-200 rounded mb-3 animate-pulse w-32"></div>
      
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2.5">
              <div className="w-3 h-3 bg-gray-200 rounded-full animate-pulse flex-shrink-0"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded mb-1 animate-pulse"></div>
                <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Travel Tips Skeleton
export function TravelTipsSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4">
      <div className="h-5 bg-gray-200 rounded mb-3 animate-pulse w-24"></div>
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-4 bg-gray-200 rounded animate-pulse"></div>
        ))}
      </div>
    </div>
  );
}

// Fare Options Skeleton
export function FareOptionsSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4">
      <div className="h-5 bg-gray-200 rounded mb-3 animate-pulse w-28"></div>
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex justify-between items-center">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-16"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-12"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Bottom Info Cards Skeleton
export function BottomInfoSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-2.5 mt-4">
      {Array.from({ length: 2 }).map((_, index) => (
        <div key={index} className="bg-green-50 border border-green-200 p-2.5 rounded-lg text-center">
          <div className="h-4 bg-green-200 rounded mb-1 animate-pulse"></div>
          <div className="h-3 bg-green-200 rounded animate-pulse"></div>
        </div>
      ))}
    </div>
  );
}

// Travel Tip Alert Skeleton
export function TravelTipAlertSkeleton() {
  return (
    <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-lg mt-2.5 flex items-center gap-2">
      <div className="w-4 h-4 bg-blue-200 rounded animate-pulse flex-shrink-0"></div>
      <div className="flex-1 h-3 bg-blue-200 rounded animate-pulse"></div>
    </div>
  );
}

// Full Mobile Route Skeleton
export function MobileRouteSkeleton() {
  return (
    <div className="max-w-sm mx-auto bg-white relative shadow-2xl overflow-hidden min-h-screen">
      {/* Status Bar */}
      <div className="h-11 bg-black flex justify-between items-center px-5">
        <div className="w-8 h-3 bg-gray-600 rounded animate-pulse"></div>
        <div className="w-20 h-3 bg-gray-600 rounded animate-pulse"></div>
        <div className="w-10 h-3 bg-gray-600 rounded animate-pulse"></div>
      </div>
      
      {/* Header Skeleton */}
      <RouteHeaderSkeleton />
      
      {/* Search Skeleton */}
      <SearchSectionSkeleton />
      
      {/* Content */}
      <div className="px-5 py-4">
        <QuickInfoCardsSkeleton />
        <RouteStepsSkeleton />
        <BottomInfoSkeleton />
        <TravelTipAlertSkeleton />
      </div>
    </div>
  );
}

// Desktop Route Skeleton
export function DesktopRouteSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="glass-card p-8">
        {/* Breadcrumbs Skeleton */}
        <div className="flex items-center gap-2 mb-6">
          <div className="h-4 bg-gray-200 rounded w-12 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="h-8 bg-gray-200 rounded mb-2 w-64 animate-pulse"></div>
            <div className="h-5 bg-gray-200 rounded w-32 animate-pulse"></div>
          </div>
          <div className="w-12 h-12 bg-gray-200 rounded animate-pulse"></div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="text-center p-4 bg-white/30 rounded-lg">
              <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
        
        {/* Route Steps */}
        <div className="mb-8">
          <div className="h-6 bg-gray-200 rounded mb-4 w-32 animate-pulse"></div>
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center p-4 bg-white/30 rounded-lg">
                <div className="w-8 h-8 bg-gray-200 rounded-full mr-4 animate-pulse"></div>
                <div className="flex-1">
                  <div className="h-5 bg-gray-200 rounded mb-1 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TravelTipsSkeleton />
          <FareOptionsSkeleton />
        </div>
      </div>
    </div>
  );
}

// Responsive Route Skeleton
export function ResponsiveRouteSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile View */}
      <div className="block md:hidden">
        <MobileRouteSkeleton />
      </div>
      
      {/* Desktop View */}
      <div className="hidden md:block">
        <DesktopRouteSkeleton />
      </div>
    </div>
  );
}

export default Skeleton;