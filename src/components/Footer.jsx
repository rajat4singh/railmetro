import Link from 'next/link';
import Image from 'next/image';
import ClientOnly from './ClientOnly';

export default function Footer() {
  // Use a static year to prevent hydration mismatches
  // The current year will be rendered client-side only
  const staticYear = 2024;

  return (
    <footer className="glass-card mx-4 mb-4 rounded-xl">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-8 h-8">
                <Image
                  src="/railmetro_logo.png"
                  alt="RailMetro Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                RailMetro
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Plan your metro journey with Railmetro.com - Find routes, view metro maps, fares, check distances, between interchange stations, and get station info for 18 Indian metro systems. Find optimal routes with real-time updates.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/railmetro/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              
              <a 
                 href="https://www.instagram.com/rail.metro/" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="text-gray-600 hover:text-pink-600 transition-colors"
                 aria-label="Follow us on Instagram"
               >
                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                 </svg>
               </a>
              
              <a 
                href="https://www.youtube.com/channel/UC3_1RTQtjDhtw-MICTXuqjQ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-red-600 transition-colors"
                aria-label="Subscribe to our YouTube channel"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              
              <a 
                href="https://www.linkedin.com/company/railmetro" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-700 transition-colors"
                aria-label="Connect with us on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              
              <a 
                href="https://x.com/railmetro_com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-black transition-colors"
                aria-label="Follow us on X (Twitter)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Popular Metros */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Popular Metros</h3>
            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/delhi" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Delhi Metro
                  </Link>
                </li>
                <li>
                  <Link href="/mumbai" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Mumbai Metro
                  </Link>
                </li>
                <li>
                  <Link href="/bangalore" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Bangalore Metro
                  </Link>
                </li>
                <li>
                  <Link href="/hyderabad" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Hyderabad Metro
                  </Link>
                </li>
                <li>
                  <Link href="/kolkata" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Kolkata Metro
                  </Link>
                </li>
                <li>
                  <Link href="/chennai" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Chennai Metro
                  </Link>
                </li>
                <li>
                  <Link href="/kochi" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Kochi Metro
                  </Link>
                </li>
                <li>
                  <Link href="/jaipur" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Jaipur Metro
                  </Link>
                </li>
                <li>
                  <Link href="/lucknow" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Lucknow Metro
                  </Link>
                </li>
              </ul>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/ahmedabad" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Ahmedabad Metro
                  </Link>
                </li>
                <li>
                  <Link href="/pune" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Pune Metro
                  </Link>
                </li>
                <li>
                  <Link href="/nagpur" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Nagpur Metro
                  </Link>
                </li>
                <li>
                  <Link href="/kanpur" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Kanpur Metro
                  </Link>
                </li>
                <li>
                  <Link href="/patna" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Patna Metro
                  </Link>
                </li>
                <li>
                  <Link href="/agra" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Agra Metro
                  </Link>
                </li>
                <li>
                  <Link href="/noida" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Noida Metro
                  </Link>
                </li>
                <li>
                  <Link href="/surat" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Surat Metro
                  </Link>
                </li>
                <li>
                  <Link href="/bhopal" className="text-gray-600 hover:text-blue-600 transition-colors">
                    Bhopal Metro
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors">
                   Metro News
                </Link>
              </li>
              <li>
                <Link href="/metro-routes" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Metro Routes
                </Link>
              </li>
              <li>
                <Link href="/metro-maps" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Metro Maps
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © <ClientOnly fallback={staticYear}>
                {new Date().getFullYear()}
              </ClientOnly> RailMetro. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-gray-600 text-sm">Made with ❤️ for Indian Metro Travelers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}