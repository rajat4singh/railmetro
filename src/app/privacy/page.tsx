import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateStaticPageMetadata } from '@/lib/seo-utils';

export const metadata: Metadata = generateStaticPageMetadata(
  'privacy',
  'Privacy Policy - RailMetro Data Protection',
  'RailMetro privacy policy explains how we collect, use, and protect your personal data while using our metro route planning services across India.'
);

export default function PrivacyPage() {
  const breadcrumbItems = [
    { href: '/', label: 'Home' },
    { href: '/privacy', label: 'Privacy Policy' }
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
                Privacy Policy
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your privacy is important to us. Learn how we protect your information.
            </p>
          </div>

          {/* Privacy Policy Content */}
          <div className="glass-card rounded-2xl p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                At RailMetro, we are committed to protecting your privacy. This privacy policy explains how we collect, 
                use, and safeguard your information when you use our metro route planning service.
              </p>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Information You Provide</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                <li>Contact information when you reach out to us</li>
                <li>Feedback and suggestions you submit</li>
                <li>Route preferences and search queries</li>
              </ul>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Information Automatically Collected</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Device information and browser type</li>
                <li>IP address and general location data</li>
                <li>Usage patterns and website interactions</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the information we collect to provide, maintain, and improve our services. Specifically:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>To provide accurate metro route planning and directions</li>
                <li>To improve our website functionality and user experience</li>
                <li>To respond to your inquiries and provide customer support</li>
                <li>To analyze usage patterns and optimize our services</li>
                <li>To ensure the security and integrity of our platform</li>
                <li>To comply with legal obligations and protect our rights</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Information Sharing</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, 
                except in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Service Providers:</strong> We may share information with trusted third-party service providers who assist us in operating our website</li>
                <li><strong>Legal Requirements:</strong> We may disclose information when required by law or to protect our rights and safety</li>
                <li><strong>Business Transfers:</strong> In the event of a merger or acquisition, user information may be transferred as part of the business assets</li>
                <li><strong>Aggregated Data:</strong> We may share anonymized, aggregated data that cannot be used to identify individual users</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Data Security</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We implement appropriate security measures to protect your personal information against unauthorized access, 
                alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments and updates</li>
                <li>Access controls and authentication measures</li>
                <li>Secure hosting and data storage practices</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                However, no method of transmission over the internet or electronic storage is 100% secure. 
                While we strive to protect your information, we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Cookies and Tracking</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our website uses cookies and similar tracking technologies to enhance your browsing experience. 
                Cookies are small files stored on your device that help us:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Improve website functionality and performance</li>
                <li>Provide personalized content and recommendations</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                You can control cookie settings through your browser preferences. However, disabling cookies may affect 
                the functionality of certain features on our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Access:</strong> Request access to the personal information we hold about you</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information under certain circumstances</li>
                <li><strong>Portability:</strong> Request a copy of your data in a structured, machine-readable format</li>
                <li><strong>Objection:</strong> Object to the processing of your personal information for certain purposes</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                To exercise these rights, please contact us at privacy@railmetro.com. We will respond to your request 
                within a reasonable timeframe and in accordance with applicable laws.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Children's Privacy</h2>
              <p className="text-gray-600 leading-relaxed">
                Our service is not intended for children under the age of 13. We do not knowingly collect personal 
                information from children under 13. If we become aware that we have collected personal information 
                from a child under 13, we will take steps to delete such information promptly.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this privacy policy from time to time to reflect changes in our practices or applicable laws. 
                We will notify users of any material changes by posting the updated policy on our website. 
                Your continued use of our service after such changes constitutes acceptance of the updated policy.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <p className="text-blue-800 font-medium">
                <strong>Last Updated:</strong> January 2024
              </p>
              <p className="text-blue-700 mt-2">
                For questions about this privacy policy, please contact us at privacy@railmetro.com
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}