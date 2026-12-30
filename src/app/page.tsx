import { Metadata } from 'next';
import { metros } from '@/data/metros';
import MetroCard from '@/components/MetroCard';
import SearchBar from '@/components/SearchBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { generateHomepageMetadata } from '@/lib/seo-utils';
import { generateHomePageStructuredData, generateOrganizationStructuredData, generateFAQStructuredData } from '@/lib/structured-data';
import TopAdUnit from '@/components/ads/TopAdUnit';

export const metadata: Metadata = generateHomepageMetadata();

export default function HomePage() {
  // Generate structured data
  const homePageStructuredData = generateHomePageStructuredData();
  const organizationStructuredData = generateOrganizationStructuredData();
  const faqStructuredData = generateFAQStructuredData();

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      
      <Header />
      
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              🚇 India's Premier Rail Metro Guide
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            Find Your Perfect
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Rail Metro Journey
            </span>
          </h1>
          {/* Search Form */}
          <SearchBar />
  
        </div>
      </section>

      {/* Top Advertisement Section */}
      <div className="bg-gray-50 py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Advertisement</p>
          <TopAdUnit className="mx-auto" />
        </div>
      </div>

      {/* Explore Metro Systems Section */}
      <section className="py-32 px-4 bg-gradient-to-b from-white to-gray-50 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-6">
              🌟 Featured Metro Networks
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Explore Rail Metro
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Systems
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Discover India's most advanced rail metro networks with comprehensive route information, real-time updates, and seamless journey planning.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {metros.map((metro) => (
              <MetroCard key={metro.id} metro={metro} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose RailMetro? */}
      <section className="py-32 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium mb-6">
              ✨ Why Choose Us
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Why Choose
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                RailMetro?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Experience India's most comprehensive and intelligent rail metro guide with cutting-edge features designed for modern travelers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                🚀
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Get instant route calculations and real-time fare information with our advanced algorithms and live data integration.
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                🗺️
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Complete Coverage</h3>
              <p className="text-gray-600 leading-relaxed">
                Access comprehensive data for all major rail metro systems across India with detailed station information and network maps.
              </p>
            </div>
            
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                📱
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Interface</h3>
              <p className="text-gray-600 leading-relaxed">
                Enjoy an intuitive, modern interface designed for effortless metro journey planning with smart suggestions and personalized recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>
      </div>
      
      <Footer />
    </>
  );
}