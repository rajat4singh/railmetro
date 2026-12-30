import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateStaticPageMetadata } from '@/lib/seo-utils';

export const metadata: Metadata = generateStaticPageMetadata(
  'disclaimer',
  'Disclaimer - RailMetro Legal Information',
  'Important disclaimer and legal information for RailMetro users. Understand limitations of liability and proper use of our metro route planning service.'
);

export default function DisclaimerPage() {
  const breadcrumbItems = [
    { href: '/', label: 'Home' },
    { href: '/disclaimer', label: 'Disclaimer' }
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
                Disclaimer
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Important information regarding the use of RailMetro services
            </p>
          </div>

          {/* Disclaimer Content */}
          <div className="glass-card rounded-2xl p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">General Information</h2>
              <p className="text-gray-600 leading-relaxed">
                The information contained on RailMetro website is for general information purposes only. 
                The information is provided by RailMetro and while we endeavor to keep the information up to date and correct, 
                we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, 
                reliability, suitability or availability with respect to the website or the information, products, services, 
                or related graphics contained on the website for any purpose.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Any reliance you place on such information is therefore strictly at your own risk. In no event will we be 
                liable for any loss or damage including without limitation, indirect or consequential loss or damage, 
                or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, 
                the use of this website.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Through this website you are able to link to other websites which are not under the control of RailMetro. 
                We have no control over the nature, content and availability of those sites. The inclusion of any links 
                does not necessarily imply a recommendation or endorse the views expressed within them.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Route Information Accuracy</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                While we strive to provide accurate and up-to-date metro route information, RailMetro does not guarantee 
                the accuracy, completeness, or timeliness of the route data, schedules, or fare information provided. 
                Metro systems may change routes, schedules, or fares without prior notice.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Users are advised to verify route information with official metro authorities before making travel plans. 
                RailMetro shall not be held responsible for any inconvenience, delays, or additional costs incurred 
                due to reliance on the information provided on this website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Availability</h2>
              <p className="text-gray-600 leading-relaxed">
                Every effort is made to keep the website up and running smoothly. However, RailMetro takes no responsibility 
                for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control. 
                We reserve the right to modify, suspend, or discontinue any aspect of the service at any time without prior notice.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Third-Party Content</h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may contain links to third-party websites or services that are not owned or controlled by RailMetro. 
                We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any 
                third-party websites or services. You further acknowledge and agree that RailMetro shall not be responsible 
                or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection 
                with use of or reliance on any such content, goods or services available on or through any such websites or services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Updates and Changes</h2>
              <p className="text-gray-600 leading-relaxed">
                This disclaimer may be updated from time to time without prior notice. Users are encouraged to review this 
                disclaimer periodically for any changes. Continued use of the RailMetro website after any modifications 
                to this disclaimer constitutes acceptance of those changes.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <p className="text-blue-800 font-medium">
                <strong>Last Updated:</strong> January 2024
              </p>
              <p className="text-blue-700 mt-2">
                For questions about this disclaimer, please contact us at support@railmetro.com
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}