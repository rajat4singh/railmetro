import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import GoogleAnalytics from '../components/GoogleAnalytics'
import GlobalAds from '../components/ads/GlobalAds'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3b82f6',
}

export const metadata: Metadata = {
  title: 'Metro Route Finder & Fare Calculator - RailMetro | India\'s Premier Metro Guide',
  description: 'Find metro routes, fares & real-time information across India. Delhi Metro, Mumbai Metro, Bangalore Metro & 18+ cities. Plan your perfect metro journey with live updates.',
  keywords: 'metro route finder, metro fare calculator, Delhi Metro, Mumbai Metro, Bangalore Metro, India metro, public transport, metro map, metro timing, route planner',
  authors: [{ name: 'RailMetro Team' }],
  creator: 'RailMetro',
  publisher: 'RailMetro',
  manifest: '/manifest.json',
  metadataBase: new URL('https://railmetro.com'),
  alternates: {
    canonical: 'https://railmetro.com',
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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Metro Route Finder & Fare Calculator - RailMetro | India\'s Premier Metro Guide',
    description: 'Find metro routes, fares & real-time information across India. Delhi Metro, Mumbai Metro, Bangalore Metro & 18+ cities. Plan your perfect metro journey with live updates.',
    url: 'https://railmetro.com',
    siteName: 'RailMetro',
    images: [
      {
        url: 'https://railmetro.com/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'RailMetro - India\'s Premier Metro Guide with Route Finder and Fare Calculator',
        type: 'image/svg+xml',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Metro Route Finder & Fare Calculator - RailMetro',
    description: 'Find metro routes, fares & real-time information across India. Delhi Metro, Mumbai Metro, Bangalore Metro & 18+ cities.',
    images: ['https://railmetro.com/og-image.svg'],
    creator: '@railmetro',
    site: '@railmetro',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="XNzVxC2yoeUZMFM2JQ_k54_bPYgXRzwRRwIvi1kGMIk" />
        
        {/* Additional Social Media Meta Tags for WhatsApp */}
        <meta property="og:image:secure_url" content="https://railmetro.com/og-image.svg" />
        <meta property="og:image:type" content="image/svg+xml" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image" content="https://railmetro.com/og-image.svg" />
        
        {/* WhatsApp specific meta tags */}
        <meta property="og:title" content="RailMetro - India's Premier Metro Guide" />
        <meta property="og:description" content="Find metro routes, fares & real-time information across India. Delhi Metro, Mumbai Metro, Bangalore Metro & 18+ cities." />
        <meta property="og:url" content="https://railmetro.com" />
        <meta property="og:site_name" content="RailMetro" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        
        {/* AdSense head script */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8367067290810845"
          strategy="beforeInteractive"
          crossOrigin="anonymous"
        />
        {/* Google Analytics and Push Notifications are loaded client-side */}
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="icon" href="/icons/icon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/icons/icon-16x16.png" sizes="16x16" type="image/png" />
        
        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/icons/icon-180x180.png" sizes="180x180" />
        <link rel="apple-touch-icon" href="/icons/icon-152x152.png" sizes="152x152" />
        <link rel="apple-touch-icon" href="/icons/icon-144x144.png" sizes="144x144" />
        <link rel="apple-touch-icon" href="/icons/icon-120x120.png" sizes="120x120" />
        <link rel="apple-touch-icon" href="/icons/icon-114x114.png" sizes="114x114" />
        <link rel="apple-touch-icon" href="/icons/icon-76x76.png" sizes="76x76" />
        <link rel="apple-touch-icon" href="/icons/icon-72x72.png" sizes="72x72" />
        <link rel="apple-touch-icon" href="/icons/icon-60x60.png" sizes="60x60" />
        <link rel="apple-touch-icon" href="/icons/icon-57x57.png" sizes="57x57" />
        
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="RailMetro" />
      </head>
      <body className={`${inter.className} bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen`}>
        <GoogleAnalytics />
        <GlobalAds />
        {children}
      </body>
    </html>
  )
}