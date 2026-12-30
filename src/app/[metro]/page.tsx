import { notFound } from 'next/navigation';

import { Metadata } from 'next';
import Link from 'next/link';
import { metros, getMetroById } from '@/data/metros';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import MetroLayout from '@/components/MetroLayout';
import DynamicMetroRouteFinder, { MetroRouteFinderFallback } from '@/components/DynamicMetroRouteFinder';
import { generateMetroPageStructuredData, generateBreadcrumbStructuredData } from '@/lib/structured-data';
import { generateMetroMetadata } from '@/lib/seo-utils';
import MetroStationsList from '@/components/MetroStationsList';
import TopAdUnit from '@/components/ads/TopAdUnit';



interface MetroPageProps {
  params: Promise<{
    metro: string;
  }>;
}

export async function generateMetadata({ params }: MetroPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const metro = getMetroById(resolvedParams.metro);
  
  if (!metro) {
    return {
      title: 'Metro Not Found - RailMetro',
      description: 'The requested metro system could not be found. Browse available metro systems on RailMetro.',
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return generateMetroMetadata(metro);
}

export default async function MetroPage({ params }: MetroPageProps) {
  const resolvedParams = await params;
  const metro = getMetroById(resolvedParams.metro);

  if (!metro) {
    notFound();
  }

  const metroStructuredData = generateMetroPageStructuredData(metro);
  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'Home', url: 'https://railmetro.com' },
    { name: metro.name, url: `https://railmetro.com/${metro.id}` }
  ]);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: metro.name, href: `/${metro.id}` },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(metroStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Breadcrumbs items={breadcrumbItems} />
          
          <MetroLayout metro={metro}>
            {/* Metro Overview */}
            <section className="glass-card p-8 mb-8">
              <div className="flex items-center mb-6">
                <span className="text-6xl mr-4">{metro.icon}</span>
                <div>
                  <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    {metro.name}
                  </h1>
                  <p className="text-xl text-gray-600">{metro.description}</p>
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
            </section>

            {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>

            {/* Route Finder Section */}
            <section className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Source and Destination Stations</h2>
              <DynamicMetroRouteFinder metroId={metro.id} />
            </section>
        

            {/* Quick Actions */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer">
                <div className="text-4xl mb-4">🗺️</div>
                <h3 className="text-xl font-semibold mb-2">Route Planner</h3>
                <p className="text-gray-600">Find the best route between stations</p>
              </div>
              
              <div className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-semibold mb-2">Fare Calculator</h3>
                <p className="text-gray-600">Calculate journey costs instantly</p>
              </div>
              
              <div className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer">
                <div className="text-4xl mb-4">🚉</div>
                <h3 className="text-xl font-semibold mb-2">Station Info</h3>
                <p className="text-gray-600">Explore all metro stations</p>
              </div>
              
              <Link href={`/${metro.id}/map`} className="glass-card p-6 text-center hover:scale-105 transition-transform cursor-pointer group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🗂️</div>
                <h3 className="text-xl font-semibold mb-2">{metro.name} Map</h3>
                <p className="text-gray-600">View complete route map</p>
              </Link>
            </section>

            {/* Metro Stations List */}
            <section className="glass-card p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">All Stations</h2>
              <MetroStationsList metroId={metro.id} />
            </section>

          </MetroLayout>
        </div>

      </main>
      
      <Footer />
    </div>
  );
}