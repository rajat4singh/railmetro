import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import SearchBar from '@/components/SearchBar';
import { generateStaticPageMetadata } from '@/lib/seo-utils';
import TopAdUnit from '@/components/ads/TopAdUnit';

export const metadata: Metadata = generateStaticPageMetadata('metro-routes');

export default function MetroRoutesPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Metro Routes', href: '/metro-routes' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Find Metro Routes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Plan your metro journey across India. Find the fastest routes, calculate fares, and get real-time information for your trip.
          </p>
        </div>
        
        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl shadow-blue-100/50 border border-white/50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              🚇 Route Finder
            </h2>
            <SearchBar />
          </div>
        </div>

        {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>
        
        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
              🗺️
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Route Planning</h3>
            <p className="text-gray-600 text-sm">
              Get the fastest and most efficient routes between any two metro stations with real-time updates.
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
              💰
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fare Calculator</h3>
            <p className="text-gray-600 text-sm">
              Calculate exact fare costs for your journey including different ticket types and discounts.
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 shadow-lg text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
              ⏱️
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Travel Time</h3>
            <p className="text-gray-600 text-sm">
              Get accurate travel time estimates including walking time and interchange delays.
            </p>
          </div>
        </div>

        {/* Popular Routes Section */}
        <div className="bg-white/80 backdrop-blur-md rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🔥 Popular Routes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
              <h3 className="font-semibold text-gray-900 mb-1">Delhi Metro</h3>
              <p className="text-sm text-gray-600 mb-2">Rajiv Chowk ↔ New Delhi</p>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">2 stations • 5 min</span>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-100">
              <h3 className="font-semibold text-gray-900 mb-1">Mumbai Metro</h3>
              <p className="text-sm text-gray-600 mb-2">Andheri ↔ Ghatkopar</p>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">12 stations • 20 min</span>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-100">
              <h3 className="font-semibold text-gray-900 mb-1">Bangalore Metro</h3>
              <p className="text-sm text-gray-600 mb-2">MG Road ↔ Indiranagar</p>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">3 stations • 8 min</span>
            </div>
            
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 border border-orange-100">
              <h3 className="font-semibold text-gray-900 mb-1">Hyderabad Metro</h3>
              <p className="text-sm text-gray-600 mb-2">Ameerpet ↔ Hitech City</p>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">8 stations • 15 min</span>
            </div>
            
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 border border-cyan-100">
              <h3 className="font-semibold text-gray-900 mb-1">Chennai Metro</h3>
              <p className="text-sm text-gray-600 mb-2">Central ↔ Airport</p>
              <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-1 rounded-full">6 stations • 12 min</span>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-4 border border-emerald-100">
              <h3 className="font-semibold text-gray-900 mb-1">Kochi Metro</h3>
              <p className="text-sm text-gray-600 mb-2">Aluva ↔ Petta</p>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">11 stations • 25 min</span>
            </div>
          </div>
        </div>
        
        {/* Tips Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            💡 Travel Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🎫</span>
              <div>
                <h3 className="font-semibold mb-1">Smart Card Benefits</h3>
                <p className="text-sm">Use metro smart cards for faster boarding and discounted fares on most metro systems.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-2xl">⏰</span>
              <div>
                <h3 className="font-semibold mb-1">Peak Hours</h3>
                <p className="text-sm">Avoid rush hours (8-10 AM, 6-8 PM) for a more comfortable journey.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-2xl">🚇</span>
              <div>
                <h3 className="font-semibold mb-1">Platform Safety</h3>
                <p className="text-sm">Stand on the right side of escalators and let passengers exit before boarding.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <span className="text-2xl">📱</span>
              <div>
                <h3 className="font-semibold mb-1">Mobile Apps</h3>
                <p className="text-sm">Download official metro apps for real-time updates and digital tickets.</p>
              </div>
            </div>
          </div>
        </div>

      </main>
      
      <Footer />
    </div>
  );
}