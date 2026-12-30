'use client';

import React from 'react';
import { generateSemanticContent } from '@/lib/semantic-content-generator';

interface StationSemanticContentProps {
  stationName: string;
  metroName: string;
  metroId: string;
  stationId: string;
  city: string;
  operationalSince: string;
  totalStations: number;
  totalLines: number;
}

const StationSemanticContent: React.FC<StationSemanticContentProps> = ({
  stationName,
  metroName,
  metroId,
  stationId,
  city,
  operationalSince,
  totalStations,
  totalLines
}) => {
  const content = generateSemanticContent({
    stationName,
    metroName,
    metroId,
    stationId,
    city,
    operationalSince,
    totalStations,
    totalLines
  });

  return (
    <div className="space-y-8">
      {/* Nearby Landmarks Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800">{content.nearbyLandmarks.title}</h2>
        </div>
        <p className="text-gray-600 mb-4">{content.nearbyLandmarks.description}</p>
        <ul className="space-y-2">
          {content.nearbyLandmarks.landmarks.map((landmark, index) => (
            <li key={index} className="flex items-start">
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span className="text-gray-700">{landmark}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Connectivity Information Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800">{content.connectivityInfo.title}</h2>
        </div>
        <p className="text-gray-600 mb-4">{content.connectivityInfo.description}</p>
        <ul className="space-y-2">
          {content.connectivityInfo.connections.map((connection, index) => (
            <li key={index} className="flex items-start">
              <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span className="text-gray-700">{connection}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Travel Tips Section */}
      <section className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800">{content.travelTips.title}</h2>
        </div>
        <p className="text-gray-600 mb-4">{content.travelTips.description}</p>
        <ul className="space-y-2">
          {content.travelTips.tips.map((tip, index) => (
            <li key={index} className="flex items-start">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span className="text-gray-700">{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Historical Context Section */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-gray-800">{content.historicalContext.title}</h2>
          </div>
          <p className="text-gray-600 mb-4 text-sm">{content.historicalContext.description}</p>
          <ul className="space-y-2">
            {content.historicalContext.facts.map((fact, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span className="text-gray-700 text-sm">{fact}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Accessibility Features Section */}
        <section className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-gray-800">{content.accessibility.title}</h2>
          </div>
          <p className="text-gray-600 mb-4 text-sm">{content.accessibility.description}</p>
          <ul className="space-y-2">
            {content.accessibility.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span className="text-gray-700 text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* SEO-friendly additional content */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
        <h2 className="text-lg font-bold text-gray-800 mb-3">
          Why Choose {stationName} Metro Station?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {stationName} metro station serves as a vital transportation hub in the {metroName} network, 
          connecting passengers to {totalStations} stations across {totalLines} metro lines. 
          Since its inception in {operationalSince}, the {metroName} has revolutionized urban transportation in {city}, 
          providing safe, reliable, and efficient travel options. {stationName} station exemplifies this commitment 
          to excellence with modern amenities, accessibility features, and strategic connectivity that makes it 
          an ideal choice for daily commuters and occasional travelers alike.
        </p>
      </section>
    </div>
  );
};

export default StationSemanticContent;