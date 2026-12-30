import { notFound } from 'next/navigation';


import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { metros, getMetroById } from '@/data/metros';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateBreadcrumbStructuredData } from '@/lib/structured-data';
import InteractiveImageViewer from '@/components/InteractiveImageViewer';
import { getMetroMapAsset } from '@/data/metro-maps';
import { seoConfig } from '@/lib/seo-utils';
import TopAdUnit from '@/components/ads/TopAdUnit';



interface MetroMapPageProps {
  params: Promise<{
    metro: string;
  }>;
}

export async function generateMetadata({ params }: MetroMapPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const metro = getMetroById(resolvedParams.metro);
  
  if (!metro) {
    return {
      title: 'Metro Map Not Found - RailMetro',
      description: 'The requested metro map could not be found. Browse available metro maps on RailMetro.',
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const title = `${metro.name} Map - View ${metro.name} Route Map`;
  const description = `View official ${metro.name} map with all stations, routes, and connections. Find the best routes in ${metro.city} with our detailed metro map.`;
  const keywords = [
    `${metro.name} map`,
    `${metro.city} metro map`,
    `${metro.name} route map`,
    `${metro.name} stations`,
    `${metro.city} transport map`,
    'interactive metro map',
    'metro route planner',
    `${metro.city} public transport`
  ];

  return {
    title,
    description,
    keywords: keywords.join(', '),
    authors: seoConfig.authors,
    creator: seoConfig.creator,
    publisher: seoConfig.publisher,
    metadataBase: seoConfig.metadataBase,
    alternates: {
      canonical: `/${metro.id}/map`,
    },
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
      url: `/${metro.id}/map`,
      siteName: seoConfig.siteName,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: getMetroMapAsset(metro.id).src,
          width: 1200,
          height: 630,
          alt: `${metro.name} Metro Map`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: seoConfig.twitter?.creator,
      site: seoConfig.twitter?.site,
      images: [getMetroMapAsset(metro.id).src],
    },
  };
}

export default async function MetroMapPage({ params }: MetroMapPageProps) {
  const resolvedParams = await params;
  const metro = getMetroById(resolvedParams.metro);

  if (!metro) {
    notFound();
  }

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'Home', url: 'https://railmetro.com' },
    { name: metro.name, url: `https://railmetro.com/${metro.id}` },
    { name: 'Route Map', url: `https://railmetro.com/${metro.id}/map` }
  ]);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: metro.name, href: `/${metro.id}` },
    { label: 'Route Map', href: `/${metro.id}/map` },
  ];

  const mapAsset = getMetroMapAsset(metro.id);
  const mapImagePath = mapAsset.src;
  
  

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            "name": `${metro.name} Route Map`,
            "description": `Complete route map of ${metro.name} showing all stations, lines, and connections`,
            "url": `https://railmetro.com${mapImagePath}`,
            "contentUrl": `https://railmetro.com${mapImagePath}`,
            "about": {
              "@type": "Place",
              "name": metro.city,
              "description": metro.description
            }
          }),
        }}
      />
      
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          {/* Page Header */}
          <div className="glass-card p-8 mb-8">
            <div className="flex items-center mb-6">
              <span className="text-6xl mr-4">{metro.icon}</span>
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {metro.name} Route Map
                </h1>
                <p className="text-xl text-gray-600">
                  Complete route map with all stations and lines
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{metro.totalStations}</div>
                <div className="text-gray-600">Total Stations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">{metro.totalLines}</div>
                <div className="text-gray-600">Metro Lines</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{metro.operationalSince}</div>
                <div className="text-gray-600">Since</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{metro.city}</div>
                <div className="text-gray-600">City</div>
              </div>
            </div>
          </div>

          {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>
        

          {/* Map Display */}
          <div className="glass-card p-8 mb-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Interactive Route Map</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore the complete {metro.name} network. Click and zoom to view station details and plan your journey.
              </p>
            </div>
            
            <div className="relative w-full aspect-[16/10] md:aspect-[16/12] lg:aspect-[16/10]">
              <InteractiveImageViewer
                src={mapImagePath}
                alt={`${metro.name} Complete Route Map`}
                width={mapAsset.width}
                height={mapAsset.height}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Link href={`/${metro.id}`} className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🗺️</div>
              <h3 className="text-xl font-semibold mb-2">Route Planner</h3>
              <p className="text-gray-600">Find the best route between stations</p>
            </Link>
            
            <Link href={`/${metro.id}`} className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💰</div>
              <h3 className="text-xl font-semibold mb-2">Fare Calculator</h3>
              <p className="text-gray-600">Calculate journey costs instantly</p>
            </Link>
            
            <Link href={`/${metro.id}`} className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🚉</div>
              <h3 className="text-xl font-semibold mb-2">Station Info</h3>
              <p className="text-gray-600">Explore all metro stations</p>
            </Link>
          </div>

          {/* Map Information */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">About {metro.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Network Overview</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• {metro.totalStations} stations across {metro.totalLines} lines</li>
                  <li>• Operational since {metro.operationalSince}</li>
                  <li>• Serving {metro.city} metropolitan area</li>
                  <li>• {metro.description}</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-700">Map Features</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• High-resolution route map</li>
                  <li>• All stations and interchanges marked</li>
                  <li>• Color-coded metro lines</li>
                  <li>• Mobile-optimized viewing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </main>
      
      <Footer />
    </div>
  );
}