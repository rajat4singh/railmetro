import React from 'react';

// Line Badge Component
function LineBadge({ line, color, isInterchange = false }) {
  const getLineColorClass = (color) => {
    const colorMap = {
      '#dc3545': 'bg-gradient-to-r from-red-500 to-red-600 shadow-red-200',
      '#007bff': 'bg-gradient-to-r from-blue-500 to-blue-600 shadow-blue-200',
      '#28a745': 'bg-gradient-to-r from-green-500 to-green-600 shadow-green-200',
      '#ffc107': 'bg-gradient-to-r from-yellow-500 to-yellow-600 shadow-yellow-200',
      '#6f42c1': 'bg-gradient-to-r from-purple-500 to-purple-600 shadow-purple-200',
      '#fd7e14': 'bg-gradient-to-r from-orange-500 to-orange-600 shadow-orange-200',
      '#20c997': 'bg-gradient-to-r from-teal-500 to-teal-600 shadow-teal-200',
      '#e83e8c': 'bg-gradient-to-r from-pink-500 to-pink-600 shadow-pink-200'
    };
    return colorMap[color] || 'bg-gradient-to-r from-gray-500 to-gray-600 shadow-gray-200';
  };

  return (
    <span className={`text-xs px-2.5 py-1 rounded-full text-white font-bold ${getLineColorClass(color)} shadow-lg border border-white/20 transition-all duration-300 ${
      isInterchange 
        ? 'ring-2 ring-amber-400 ring-opacity-70 shadow-amber-200 transform hover:scale-105 animate-pulse' 
        : 'hover:shadow-xl'
    }`}>
      {line}
    </span>
  );
}

// Step Dot Component
function StepDot({ type, isLast }) {
  const getDotClasses = () => {
    const baseClasses = 'rounded-full relative flex-shrink-0 shadow-lg border-2 border-white';
    switch (type) {
      case 'start':
        return `${baseClasses} w-4 h-4 bg-gradient-to-br from-green-400 to-green-600 ring-2 ring-green-200`;
      case 'end':
        return `${baseClasses} w-4 h-4 bg-gradient-to-br from-green-400 to-green-600 ring-2 ring-green-200`;
      case 'interchange':
        return `${baseClasses} w-5 h-5 bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-500 ring-2 ring-amber-300 shadow-xl animate-pulse border-amber-200`;
      default:
        return `${baseClasses} w-3.5 h-3.5 bg-gradient-to-br from-blue-400 to-blue-600 ring-1 ring-blue-200`;
    }
  };

  const getConnectorClasses = () => {
    switch (type) {
      case 'start':
      case 'end':
        return 'absolute left-1/2 top-4 w-0.5 h-6 bg-gradient-to-b from-gray-300 to-gray-400 transform -translate-x-1/2';
      case 'interchange':
        return 'absolute left-1/2 top-5 w-0.5 h-6 bg-gradient-to-b from-amber-300 to-amber-500 transform -translate-x-1/2 shadow-sm';
      default:
        return 'absolute left-1/2 top-3.5 w-0.5 h-6 bg-gradient-to-b from-gray-300 to-gray-400 transform -translate-x-1/2';
    }
  };

  return (
    <div className={getDotClasses()}>
      {!isLast && (
        <div className={getConnectorClasses()} />
      )}
    </div>
  );
}

// Route Alert Component
function RouteAlertComponent({ alerts }) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="mb-4">
      {alerts.map((alert, index) => (
        <div key={index} className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 p-3 rounded-xl mb-2 text-sm text-yellow-800 flex items-center gap-3 shadow-sm">
          <span className="text-lg">{alert.icon}</span>
          <span className="font-medium">{alert.message}</span>
        </div>
      ))}
    </div>
  );
}

// Loading Skeleton
function RouteStepsSkeleton() {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
      <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg mb-4 animate-pulse"></div>
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="w-4 h-4 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full animate-pulse shadow-sm"></div>
            <div className="flex-1">
              <div className="h-5 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg mb-2 animate-pulse"></div>
              <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-24 animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main RouteSteps Component
export default function RouteSteps({ steps, alerts, isLoading = false }) {
  if (isLoading) {
    return <RouteStepsSkeleton />;
  }

  if (!steps || steps.length === 0) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center text-gray-500 shadow-lg">
        <div className="text-4xl mb-2">🚇</div>
        <div className="font-medium">No route information available</div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <RouteAlertComponent alerts={alerts || []} />
      
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-5">
          <div className="text-2xl">🚇</div>
          <h3 className="text-lg font-bold text-gray-800">Route Details</h3>
        </div>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isFirst = index === 0;
            const isLast = index === steps.length - 1;
            const isInterchange = step.isInterchange;
            
            let dotType = 'normal';
            if (isFirst) dotType = 'start';
            else if (isLast) dotType = 'end';
            else if (isInterchange) dotType = 'interchange';
            
            return (
              <div key={index} className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-300 ${
                isInterchange 
                  ? 'bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-2 border-amber-200 shadow-lg hover:shadow-xl hover:from-amber-100 hover:via-yellow-100 hover:to-orange-100 transform hover:scale-[1.02]' 
                  : 'hover:bg-gray-50 transition-colors duration-200'
              }`}>
                <StepDot type={dotType} isLast={isLast} />
                <div className="flex-1 min-w-0">
                  <div className={`font-bold text-base mb-2 leading-tight ${
                    isInterchange ? 'text-amber-900' : 'text-gray-800'
                  }`}>
                    {step.station.name}
                    {isInterchange && (
                      <span className="ml-2 inline-flex items-center gap-1 text-xs bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2 py-1 rounded-full font-bold shadow-md animate-pulse">
                        <span className="text-yellow-200">⭐</span>
                        <span>INTERCHANGE</span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <LineBadge line={step.line.name} color={step.line.color} isInterchange={isInterchange} />
                    {step.interchangeLines && step.interchangeLines.map((line, lineIndex) => (
                      <LineBadge key={lineIndex} line={line.name} color={line.color} isInterchange />
                    ))}
                  </div>
                  {isInterchange && (
                    <div className="mt-2 p-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg border border-amber-300">
                      <div className="flex items-center gap-2 text-sm text-amber-800 font-medium">
                        <span className="text-lg animate-spin">🔄</span>
                        <span>Transfer point - Change lines here</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Compact version for smaller displays
export function RouteStepsCompact({ steps, isLoading = false }) {
  if (isLoading) {
    return (
      <div className="bg-gray-50 p-3 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!steps || steps.length === 0) return null;

  const firstStation = steps[0]?.station.name;
  const lastStation = steps[steps.length - 1]?.station.name;
  const interchangeCount = steps.filter(step => step.isInterchange).length;

  return (
    <div className="bg-gray-50 p-3 rounded-lg text-sm">
      <div className="flex items-center justify-between">
        <span className="font-medium text-gray-700">{firstStation}</span>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          {interchangeCount > 0 && (
            <span className="bg-red-100 text-red-600 px-1.5 py-0.5 rounded">
              {interchangeCount} change{interchangeCount > 1 ? 's' : ''}
            </span>
          )}
        </div>
        <span className="font-medium text-gray-700">{lastStation}</span>
      </div>
    </div>
  );
}

// Export individual components
export { LineBadge, StepDot, RouteAlertComponent };