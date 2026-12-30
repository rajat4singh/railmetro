import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateStaticPageMetadata } from '@/lib/seo-utils';

export const metadata: Metadata = generateStaticPageMetadata(
  'terms',
  'Terms & Conditions - RailMetro Service Agreement',
  'Read RailMetro terms and conditions governing the use of our metro route planning service. Understand your rights and responsibilities as a user.'
);

export default function TermsPage() {
  const breadcrumbItems = [
    { href: '/', label: 'Home' },
    { href: '/terms', label: 'Terms & Conditions' }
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
                Terms & Conditions
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Please read these terms carefully before using our service
            </p>
          </div>

          {/* Terms Content */}
          <div className="glass-card rounded-2xl p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                By accessing and using RailMetro ("the Service"), you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p className="text-gray-600 leading-relaxed">
                These Terms and Conditions ("Terms") govern your use of our website located at railmetro.com 
                (the "Service") operated by RailMetro ("us", "we", or "our").
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Use License</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of the materials on RailMetro's website 
                for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display (commercial or non-commercial)</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                This license shall automatically terminate if you violate any of these restrictions and may be terminated 
                by RailMetro at any time. Upon terminating your viewing of these materials or upon the termination of this license, 
                you must destroy any downloaded materials in your possession whether in electronic or printed format.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Description</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                RailMetro provides metro route planning and navigation services. Our service includes:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Route planning between metro stations</li>
                <li>Travel time estimates and fare calculations</li>
                <li>Station information and connectivity details</li>
                <li>Real-time updates when available</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                We reserve the right to modify, suspend, or discontinue any aspect of the service at any time without prior notice.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">User Responsibilities</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                By using our service, you agree to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Use the service only for lawful purposes and in accordance with these Terms</li>
                <li>Not use the service in any way that could damage, disable, overburden, or impair our servers</li>
                <li>Not attempt to gain unauthorized access to any part of the service</li>
                <li>Verify critical travel information with official metro authorities</li>
                <li>Not rely solely on our service for time-sensitive travel plans</li>
                <li>Respect the intellectual property rights of RailMetro and third parties</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Information Accuracy</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                While we strive to provide accurate and up-to-date information, RailMetro makes no warranties about:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>The accuracy, completeness, or timeliness of route information</li>
                <li>The availability of metro services or stations</li>
                <li>Real-time updates or service disruptions</li>
                <li>Fare calculations or pricing information</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                Metro systems may change routes, schedules, or fares without notice. Users are responsible for 
                verifying current information with official metro authorities before making travel plans.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                In no event shall RailMetro or its suppliers be liable for any damages (including, without limitation, 
                damages for loss of data or profit, or due to business interruption) arising out of the use or inability 
                to use the materials on RailMetro's website, even if RailMetro or a RailMetro authorized representative 
                has been notified orally or in writing of the possibility of such damage.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability 
                for consequential or incidental damages, these limitations may not apply to you.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Privacy Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your 
                information when you use our service. By using our service, you agree to the collection and use of 
                information in accordance with our Privacy Policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The service and its original content, features, and functionality are and will remain the exclusive 
                property of RailMetro and its licensors. The service is protected by copyright, trademark, and other laws.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our trademarks and trade dress may not be used in connection with any product or service without our 
                prior written consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Termination</h2>
              <p className="text-gray-600 leading-relaxed">
                We may terminate or suspend your access immediately, without prior notice or liability, for any reason 
                whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use 
                the service will cease immediately.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms shall be interpreted and governed by the laws of India, without regard to its conflict 
                of law provisions. Our failure to enforce any right or provision of these Terms will not be considered 
                a waiver of those rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect. 
                What constitutes a material change will be determined at our sole discretion.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <p className="text-blue-800 font-medium">
                <strong>Last Updated:</strong> January 2024
              </p>
              <p className="text-blue-700 mt-2">
                For questions about these terms, please contact us at legal@railmetro.com
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}