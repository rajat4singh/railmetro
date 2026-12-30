import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    template: '%s | RailMetro Blog',
    default: 'RailMetro Blog - Latest News and Updates',
  },
  description: 'Stay updated with the latest news, insights, and updates from RailMetro.',
  keywords: ['blog', 'news', 'updates', 'railmetro', 'insights'],
  authors: [{ name: 'RailMetro Team' }],
  creator: 'RailMetro',
  publisher: 'RailMetro',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com',
    siteName: 'RailMetro Blog',
    title: 'RailMetro Blog - Latest News and Updates',
    description: 'Stay updated with the latest news, insights, and updates from RailMetro.',
    images: [
      {
        url: '/images/og-blog.jpg',
        width: 1200,
        height: 630,
        alt: 'RailMetro Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RailMetro Blog - Latest News and Updates',
    description: 'Stay updated with the latest news, insights, and updates from RailMetro.',
    images: ['/images/twitter-blog.jpg'],
    creator: '@railmetro',
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog`,
    types: {
      'application/rss+xml': [
        {
          url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://railmetro.com'}/blog/feed.xml`,
          title: 'RailMetro Blog RSS Feed',
        },
      ],
    },
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}