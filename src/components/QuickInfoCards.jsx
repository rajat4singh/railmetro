import React from 'react';

function InfoCard({ value, label, color = 'text-blue-600', isLoading = false }) {
  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-xl text-center shadow-sm border border-gray-100">
        <div className="h-5 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg mb-2 animate-pulse"></div>
        <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
      </div>
    );
  }

  const getGradientClass = (color) => {
    const gradientMap = {
      'text-blue-600': 'from-blue-50 to-blue-100 border-blue-200',
      'text-green-600': 'from-green-50 to-green-100 border-green-200',
      'text-purple-600': 'from-purple-50 to-purple-100 border-purple-200',
      'text-orange-600': 'from-orange-50 to-orange-100 border-orange-200',
      'text-red-600': 'from-red-50 to-red-100 border-red-200',
      'text-indigo-600': 'from-indigo-50 to-indigo-100 border-indigo-200'
    };
    return gradientMap[color] || 'from-gray-50 to-gray-100 border-gray-200';
  };

  const getIconClass = (label) => {
    const iconMap = {
      'Travel Time': '🕒',
      'Fare': '💰',
      'Distance': '📏',
      'Stations': '🚉',
      'Interchange': '🔄',
      'Lines': '🚇'
    };
    return iconMap[label] || '📍';
  };

  return (
    <div className={`bg-gradient-to-br ${getGradientClass(color)} p-3 rounded-xl text-center shadow-sm border hover:shadow-md transition-all duration-200`}>
      <div className="text-lg mb-1">{getIconClass(label)}</div>
      <div className={`text-lg font-bold ${color} mb-1 leading-tight`}>
        {value}
      </div>
      <div className="text-xs text-gray-600 font-medium uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}

export default function QuickInfoCards({
  duration,
  fare,
  distance,
  stations,
  interchanges,
  lines,
  isLoading = false
}) {
  const infoItems = [
    {
      value: duration,
      label: 'Travel Time',
      color: 'text-blue-600'
    },
    {
      value: fare,
      label: 'Fare',
      color: 'text-green-600'
    },
    {
      value: distance,
      label: 'Distance',
      color: 'text-purple-600'
    },
    {
      value: stations.toString(),
      label: 'Stations',
      color: 'text-orange-600'
    },
    {
      value: interchanges.toString(),
      label: 'Interchange',
      color: 'text-red-600'
    },
    {
      value: lines.toString(),
      label: 'Lines',
      color: 'text-indigo-600'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 my-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Route Information</h3>
      <div className="grid grid-cols-3 gap-3">
        {infoItems.map((item, index) => (
          <InfoCard
            key={index}
            value={item.value}
            label={item.label}
            color={item.color}
            isLoading={isLoading}
          />
        ))}
      </div>
    </div>
  );
}

// Alternative layout for desktop
export function QuickInfoCardsDesktop({
  duration,
  fare,
  distance,
  stations,
  interchanges,
  lines,
  isLoading = false
}) {
  const infoItems = [
    {
      value: fare,
      label: 'Fare',
      color: 'text-blue-600'
    },
    {
      value: duration,
      label: 'Duration',
      color: 'text-green-600'
    },
    {
      value: distance,
      label: 'Distance',
      color: 'text-purple-600'
    },
    {
      value: stations.toString(),
      label: 'Stations',
      color: 'text-orange-600'
    },
    {
      value: interchanges.toString(),
      label: 'Interchanges',
      color: 'text-red-600'
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="text-center p-4 bg-white/30 rounded-lg">
            <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {infoItems.map((item, index) => (
        <div key={index} className="text-center p-4 bg-white/30 rounded-lg">
          <div className={`text-2xl font-bold ${item.color}`}>
            {item.value}
          </div>
          <div className="text-sm text-gray-600">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

// Compact version for smaller spaces
export function QuickInfoCompact({
  duration,
  fare,
  distance,
  stations,
  interchanges,
  lines,
  isLoading = false
}) {
  if (isLoading) {
    return (
      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="text-center">
            <div className="h-4 w-8 bg-gray-200 rounded mb-1 animate-pulse"></div>
            <div className="h-3 w-12 bg-gray-200 rounded animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-xs">
      <div className="text-center">
        <div className="font-bold text-blue-600">{duration}</div>
        <div className="text-gray-600">Time</div>
      </div>
      <div className="text-center">
        <div className="font-bold text-green-600">{fare}</div>
        <div className="text-gray-600">Fare</div>
      </div>
      <div className="text-center">
        <div className="font-bold text-purple-600">{stations}</div>
        <div className="text-gray-600">Stations</div>
      </div>
      <div className="text-center">
        <div className="font-bold text-red-600">{interchanges}</div>
        <div className="text-gray-600">Changes</div>
      </div>
    </div>
  );
}