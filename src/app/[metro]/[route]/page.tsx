import React from 'react';


import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import ClientOnlyMetroRouteFinder from '@/components/ClientOnlyMetroRouteFinder';
import InteractiveImageViewer from '@/components/InteractiveImageViewer';
import AllPossibleRoutes from '@/components/AllPossibleRoutes';
import { metros, getMetroById } from '@/data/metros';
import { generateRouteMetadata, parseRouteSlug } from '@/lib/seo-utils';
import { generateRoutePageStructuredData, generateBreadcrumbStructuredData } from '@/lib/structured-data';
import { getMetroMapAsset } from '@/data/metro-maps';
import { getMetroRouteFinderData, getStationList } from '@/utils/metro-parser';
import TopAdUnit from '@/components/ads/TopAdUnit';

interface RoutePageProps {
  params: Promise<{
    metro: string;
    route: string;
  }>;
}



export async function generateMetadata({ params }: RoutePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const metro = getMetroById(resolvedParams.metro);
  
  if (!metro) {
    return {
      title: 'Route Not Found - RailMetro',
      description: 'The requested metro route could not be found. Browse available routes on RailMetro.',
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const parsedRoute = parseRouteSlug(resolvedParams.route);
  
  if (!parsedRoute) {
    return {
      title: `Invalid Route - ${metro.name} | RailMetro`,
      description: `Invalid route format for ${metro.name}. Browse available routes and find the best metro connections.`,
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  // Generate sample fare and duration data
  const additionalData = {
    fare: '25',
    duration: '45 mins',
    distance: '12.5 km'
  };

  return generateRouteMetadata(metro, parsedRoute, resolvedParams.route, additionalData);
}

// Helper function to parse route parameter and extract source/destination
function parseRouteParam(route: string): { source: string; destination: string } {
  if (!route || typeof route !== 'string') {
    return { source: 'Unknown Station', destination: 'Unknown Station' };
  }
  
  // Split by '-to-' to get source and destination
  const parts = route.split('-to-');
  if (parts.length !== 2) {
    return { source: 'Unknown Station', destination: 'Unknown Station' };
  }
  
  return {
    source: parts[0],
    destination: parts[1]
  };
}

// Helper function to convert slug to readable station name
function slugToStationName(slug: string): string {
  if (!slug || typeof slug !== 'string') return 'Unknown Station';
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Helper function to get Hindi station names (dummy data for now)
function getHindiStationName(englishName: string): string {
  const hindiMap: Record<string, string> = {
    'Akshardham': 'अक्षरधाम',
    'Arjan Garh': 'अर्जन गढ़',
    'Rajiv Chowk': 'राजीव चौक',
    'New Delhi': 'नई दिल्ली',
    'Dwarka': 'द्वारका',
    'Gurgaon': 'गुड़गांव',
    'Anand Vihar Isbt': 'आनंद विहार आईएसबीटी'
  };
  return hindiMap[englishName] || englishName;
}

export default async function MetroRoutePage({ params }: RoutePageProps) {
  const resolvedParams = await params;
  const { source: sourceSlug, destination: destinationSlug } = parseRouteParam(resolvedParams?.route);
  const sourceStation = slugToStationName(sourceSlug);
  const destinationStation = slugToStationName(destinationSlug);
  const sourceStationHindi = getHindiStationName(sourceStation);
  const destinationStationHindi = getHindiStationName(destinationStation);
  
  const metro = getMetroById(resolvedParams?.metro);
  const metroMapAsset = getMetroMapAsset(resolvedParams?.metro);
  const metroId = resolvedParams?.metro || 'delhi';

  // Resolved on the server so the route finder and the station list are part
  // of the first paint instead of being injected after a client-side fetch.
  const routeFinderData = getMetroRouteFinderData(metroId);
  const stationList = getStationList(metroId, sourceSlug);
  
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: resolvedParams?.metro ? resolvedParams.metro.charAt(0).toUpperCase() + resolvedParams.metro.slice(1) : 'Metro', href: `/${resolvedParams?.metro || ''}` },
    { label: `${sourceStation} to ${destinationStation}`, href: '' }
  ];

  // Dummy journey data
  const journeyData = {
    fare: '₹25',
    travelTime: '45 mins',
    totalStations: '12',
    interchange: '2'
  };

  // Generate structured data
  const routeStructuredData = metro ? generateRoutePageStructuredData(
    metro,
    sourceStation,
    destinationStation,
    {
      fare: journeyData.fare,
      duration: journeyData.travelTime,
      distance: `${journeyData.totalStations} stations`
    }
  ) : null;

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'Home', url: 'https://railmetro.com/' },
    { name: metro?.name || 'Metro', url: `https://railmetro.com/${resolvedParams?.metro || ''}` },
    { name: `${sourceStation} to ${destinationStation}`, url: `https://railmetro.com/${resolvedParams?.metro || ''}/${resolvedParams?.route || ''}` }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Structured Data */}
      {routeStructuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(routeStructuredData),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />
      
      <Header />
      
      {/* The route finder stylesheet ships its own `.container` rule, which
          would override the Tailwind `container` utility and collapse this
          element to 900px. Explicit sizing avoids the collision. */}
      <main className="w-full max-w-7xl mx-auto px-4 py-8 overflow-x-hidden">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        {/* Main Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {sourceStation} to {destinationStation} Metro Route
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-700">
            {sourceStationHindi} से {destinationStationHindi} मेट्रो रूट
          </h2>
        </div>

        {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>

        {/* Interactive Route Finder */}
        {routeFinderData?.html ? (
          <>
            <style dangerouslySetInnerHTML={{ __html: routeFinderData.css }} />
            <ClientOnlyMetroRouteFinder
              metroId={metroId}
              sourceStation={sourceSlug}
              destinationStation={destinationSlug}
              className="w-full"
              initialHtml={routeFinderData.html}
            />
          </>
        ) : (
          <ClientOnlyMetroRouteFinder
            metroId={metroId}
            sourceStation={sourceSlug}
            destinationStation={destinationSlug}
            className="w-full"
          />
        )}

        {/* Metro Map Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            {resolvedParams?.metro ? resolvedParams.metro.charAt(0).toUpperCase() + resolvedParams.metro.slice(1) : 'Metro'} Metro Map
          </h2>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 w-full overflow-hidden">
            <div className="h-96 md:h-[500px] lg:h-[600px] w-full overflow-hidden">
              <InteractiveImageViewer
                src={metroMapAsset.src}
                alt={`${resolvedParams?.metro ? resolvedParams.metro.charAt(0).toUpperCase() + resolvedParams.metro.slice(1) : 'Metro'} Route Map`}
                width={metroMapAsset.width}
                height={metroMapAsset.height}
                className="w-full h-full max-w-full"
              />
            </div>
            <p className="text-sm text-gray-600 mt-4 text-center">
              Use mouse wheel to zoom, drag to pan, or click the fullscreen button for better viewing
            </p>
          </div>
        </div>

        {/* All Possible Routes Section */}
        <AllPossibleRoutes
          metroId={metroId}
          sourceStationId={sourceSlug}
          sourceStationName={sourceStation}
          destinationStationId={destinationSlug}
          destinationStationName={destinationStation}
          initialStations={stationList}
        />
      </main>

      <Footer />
    </div>
  );
}