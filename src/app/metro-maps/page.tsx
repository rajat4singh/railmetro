import { Metadata } from 'next';
import { metros } from '@/data/metros';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import MetroMapCard from '@/components/MetroMapCard';
import { generateStaticPageMetadata } from '@/lib/seo-utils';
import TopAdUnit from '@/components/ads/TopAdUnit';

export const metadata: Metadata = generateStaticPageMetadata('metro-maps');

export default function MetroMapsPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Metro Maps', href: '/metro-maps' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Metro Route Maps
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore detailed route maps of all metro systems across India. View station layouts, line connections, and plan your journey effectively.
          </p>
        </div>

        {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>
        
        {/* Metro Maps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metros.map((metro) => (
            <MetroMapCard key={metro.id} metro={metro} />
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-16 bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            About Metro Route Maps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700">
            <div>
              <h3 className="font-semibold text-lg mb-2">📍 Interactive Maps</h3>
              <p className="text-sm leading-relaxed">
                Our metro maps provide detailed station information, line connections, and interchange points to help you navigate efficiently.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">🚇 Real-time Updates</h3>
              <p className="text-sm leading-relaxed">
                Maps are regularly updated to reflect new stations, line extensions, and service changes across all metro networks.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">📱 Mobile Friendly</h3>
              <p className="text-sm leading-relaxed">
                Access high-quality metro maps on any device. Perfect for planning your journey on the go.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">💾 Downloadable</h3>
              <p className="text-sm leading-relaxed">
                Download maps for offline use. Never get lost even when you don't have internet connectivity.
              </p>
            </div>
          </div>
        </div>

      </main>
      
      <Footer />
    </div>
  );
}