import React from 'react';


import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import AllPossibleRoutes from '@/components/AllPossibleRoutes';
import InteractiveImageViewer from '@/components/InteractiveImageViewer';
import StationSemanticContent from '@/components/StationSemanticContent';
import { metros, getMetroById } from '@/data/metros';
import { generateStationStructuredData } from '@/lib/structured-data';
import { getMetroMapAsset } from '@/data/metro-maps';
import { getStationList } from '@/utils/metro-parser';
import TopAdUnit from '@/components/ads/TopAdUnit';

interface StationPageProps {
  params: Promise<{
    metro: string;
    stationSlug: string;
  }>;
}

// Helper function to parse station slug and extract station name
function parseStationSlug(stationSlug: string): { stationName: string; stationId: string } {
  if (!stationSlug || typeof stationSlug !== 'string') {
    return { stationName: 'Unknown Station', stationId: 'unknown' };
  }
  
  // Remove '-metro-station' suffix if present
  const cleanSlug = stationSlug.replace(/-metro-station$/, '');
  
  // Convert slug to readable station name
  const stationName = cleanSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return {
    stationName,
    stationId: cleanSlug
  };
}

// Helper function to get Hindi station names (basic mapping)
function getHindiStationName(englishName: string): string {
  const hindiMap: Record<string, string> = {
    'Akshardham': 'अक्षरधाम',
    'Arjan Garh': 'अर्जन गढ़',
    'Rajiv Chowk': 'राजीव चौक',
    'New Delhi': 'नई दिल्ली',
    'Dwarka': 'द्वारका',
    'Gurgaon': 'गुड़गांव',
    'Anand Vihar Isbt': 'आनंद विहार आईएसबीटी',
    'Central Secretariat': 'केंद्रीय सचिवालय',
    'Connaught Place': 'कनॉट प्लेस',
    'Chandni Chowk': 'चांदनी चौक',
    'Red Fort': 'लाल किला',
    'Kashmere Gate': 'कश्मीरी गेट',
    'Civil Lines': 'सिविल लाइन्स',
    'Vidhan Sabha': 'विधान सभा',
    'Vishwavidyalaya': 'विश्वविद्यालय',
    'Inderlok': 'इंदरलोक',
    'Kanhaiya Nagar': 'कन्हैया नगर',
    'Keshav Puram': 'केशव पुरम',
    'Netaji Subhash Place': 'नेताजी सुभाष प्लेस',
    'Kohat Enclave': 'कोहाट एन्क्लेव',
    'Pitam Pura': 'पीतम पुरा',
    'Rohini East': 'रोहिणी पूर्व',
    'Rohini West': 'रोहिणी पश्चिम',
    'Rithala': 'रिठाला'
  };
  return hindiMap[englishName] || englishName;
}



export async function generateMetadata({ params }: StationPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const { metro, stationSlug } = resolvedParams;
  const metroData = getMetroById(metro);
  const { stationName } = parseStationSlug(stationSlug);
  
  if (!metroData) {
    return {
      title: 'Station Not Found',
      description: 'The requested metro station could not be found.'
    };
  }

  const title = `${stationName} Metro Station - ${metroData.name}`;
  const description = `${stationName} ${metroData.name} station. Find routes, timings, facilities, nearby attractions, and real-time information for your journey.`;
  
  const canonicalUrl = `https://railmetro.com/${metro}/metro-station/${stationSlug}`;
  
  return {
    title,
    description,
    keywords: [
      `${stationName} metro station`,
      `${stationName} ${metroData.name} station`,
      `${metroData.name}`,
      `${metro} metro`,
      'metro route',
      'metro timings',
      'metro facilities',
      'public transport',
      'metro guide',
      'station information',
      'metro map'
    ].join(', '),
    authors: [{ name: 'RailMetro Team' }],
    creator: 'RailMetro',
    publisher: 'RailMetro',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'RailMetro - Your Metro Guide',
      images: [
        {
          url: `https://railmetro.com${getMetroMapAsset(metro).src}`,
          width: 1200,
          height: 630,
          alt: `${metroData.name} Route Map`,
        }
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://railmetro.com${getMetroMapAsset(metro).src}`],
      creator: '@railmetro_in',
    },
    alternates: {
      canonical: canonicalUrl,
    },
    other: {
      'geo.region': 'IN',
      'geo.placename': metroData.name,
    }
  };
}

export default async function StationPage({ params }: StationPageProps) {
  const resolvedParams = await params;
  const { metro, stationSlug } = resolvedParams;
  const metroData = getMetroById(metro);
  const { stationName, stationId } = parseStationSlug(stationSlug);
  
  if (!metroData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Metro Not Found</h1>
            <p className="text-gray-600">The requested metro system could not be found.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: metroData.name, href: `/${metro}` },
    { label: 'Metro Stations', href: `/${metro}#stations` },
    { label: stationName, href: `/${metro}/metro-station/${stationSlug}` }
  ];

  const hindiStationName = getHindiStationName(stationName);
  const metroMapAsset = getMetroMapAsset(metro);
  const metroMapPath = metroMapAsset.src;
  // Resolved on the server so the station list renders in the initial HTML
  // instead of swapping in after a client-side fetch.
  const stationList = getStationList(metro, stationId);
  
  const structuredData = generateStationStructuredData({
    stationName,
    metroName: metroData.name,
    metroId: metro,
    stationId,
    city: metroData.city,
    url: `https://railmetro.com/${metro}/metro-station/${stationSlug}`,
    mapUrl: `https://railmetro.com${metroMapPath}`,
    operationalSince: metroData.operationalSince.toString(),
    totalStations: metroData.totalStations,
    totalLines: metroData.totalLines
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{stationName} Metro Station</h1>
              {hindiStationName !== stationName && (
                <p className="text-lg text-gray-600 mt-1">{hindiStationName}</p>
              )}
              <p className="text-blue-600 font-medium">{metroData.name}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Station Information</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Metro System:</span>
                  <span className="font-medium">{metroData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Station Code:</span>
                  <span className="font-medium">{stationId.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Operational Status:</span>
                  <span className="text-green-600 font-medium">Operational</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Type:</span>
                  <span className="font-medium">Underground/Elevated</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Facilities</h2>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Escalators</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Lifts</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Parking</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Restrooms</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Metro Route Map</h2>
          {/* Fixed-height box reserves the space before the map finishes
              downloading, so the content below never reflows. */}
          <div className="relative w-full h-[320px] sm:h-[400px] md:h-[480px] lg:h-[560px] overflow-hidden rounded-lg">
            <InteractiveImageViewer
              src={metroMapPath}
              alt={`${metroData.name} Route Map`}
              width={metroMapAsset.width}
              height={metroMapAsset.height}
              className="w-full h-full"
            />
          </div>
        </div>

        <AllPossibleRoutes
          metroId={metro}
          sourceStationId={stationId}
          sourceStationName={stationName}
          initialStations={stationList}
        />

        {/* Semantic Content Section */}
        <div className="mb-8">
          <StationSemanticContent
          stationName={stationName}
          metroName={metroData.name}
          metroId={metro}
          stationId={stationId}
          city={metroData.city}
          operationalSince={metroData.operationalSince.toString()}
          totalStations={metroData.totalStations}
          totalLines={metroData.totalLines}
        />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}