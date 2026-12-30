'use client';

import Image from 'next/image';
import Link from 'next/link';

interface MetroMapCardProps {
  metro: {
    id: string;
    name: string;
    city: string;
    description: string;
    totalStations: number;
    totalLines: number;
    operationalSince: number;
  };
}

export default function MetroMapCard({ metro }: MetroMapCardProps) {
  const logoPath = `/metro logos/${metro.id}-metro-logo.png`;
  
  return (
    <Link href={`/${metro.id}/map`} className="block">
      <div className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 p-4">
        {/* Header with Logo and Name */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 flex-shrink-0">
            <Image
              src={logoPath}
              alt={`${metro.name} Logo`}
              width={32}
              height={32}
              className="w-full h-full object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = '/metro logos/delhi-metro-logo.png'; // Fallback logo
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 text-sm truncate">{metro.name}</h3>
          </div>
          <div className="text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}