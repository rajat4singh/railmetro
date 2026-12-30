import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateStaticPageMetadata } from '@/lib/seo-utils';

export const metadata: Metadata = generateStaticPageMetadata('about');

export default function AboutPage() {
  const breadcrumbItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' }
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Breadcrumbs items={breadcrumbItems} />
          
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="relative w-12 h-12">
                <Image
                  src="/railmetro_logo.png"
                  alt="RailMetro Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                About RailMetro
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted companion for metro route planning and fare calculation across India
            </p>
          </div>

          {/* Main Content */}
          <div className="glass-card rounded-2xl p-8 mb-8">
            <div className="space-y-8">
              {/* Mission Section */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed">
                  At RailMetro, we're dedicated to making metro travel across India simple, efficient, and accessible for everyone. 
                  Our platform provides comprehensive route planning, accurate fare calculations, and up-to-date information for 
                  metro systems in major Indian cities.
                </p>
              </section>

              {/* What We Offer */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">What We Offer</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-blue-800 mb-3">Route Planning</h3>
                    <p className="text-gray-600">
                      Find the fastest and most efficient routes between any two metro stations with detailed step-by-step directions.
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-green-800 mb-3">Fare Calculation</h3>
                    <p className="text-gray-600">
                      Get accurate fare information for your journey, including different ticket types and payment options.
                    </p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-purple-800 mb-3">Interactive Maps</h3>
                    <p className="text-gray-600">
                      Explore detailed metro maps with station information, line connections, and real-time updates.
                    </p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-orange-800 mb-3">Multi-City Coverage</h3>
                    <p className="text-gray-600">
                      Access information for metro systems across 18 major Indian cities, all in one convenient platform.
                    </p>
                  </div>
                </div>
              </section>

              {/* Why Choose Us */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Choose RailMetro?</h2>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">
                      <strong>Comprehensive Coverage:</strong> We cover metro systems in 18 major Indian cities with detailed route and fare information.
                    </p>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">
                      <strong>User-Friendly Interface:</strong> Our intuitive design makes it easy to plan your journey in just a few clicks.
                    </p>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">
                      <strong>Accurate Information:</strong> We regularly update our database to ensure you get the most current route and fare details.
                    </p>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">
                      <strong>Free to Use:</strong> All our services are completely free, making metro travel planning accessible to everyone.
                    </p>
                  </li>
                </ul>
              </section>

              {/* Our Commitment */}
              <section>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Commitment</h2>
                <p className="text-gray-600 leading-relaxed">
                  We're committed to continuously improving our platform and expanding our coverage to serve the growing 
                  metro network across India. Your feedback helps us enhance our services and provide better travel planning 
                  solutions for millions of metro commuters.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}