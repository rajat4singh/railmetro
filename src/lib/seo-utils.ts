import { Metadata } from 'next';
import { Metro } from '@/data/metros';
import { ParsedRoute, RouteMetadata } from '@/types/route';

interface SEOConfig {
  baseUrl: string;
  siteName: string;
  defaultImage: string;
  twitterHandle?: string;
  publisher: string;
  authors: { name: string }[];
  creator: string;
  metadataBase: URL;
  twitter?: {
    creator?: string;
    site?: string;
  };
}

const seoConfig: SEOConfig = {
  baseUrl: 'https://railmetro.com',
  siteName: 'Rail Metro',
  defaultImage: 'https://railmetro.com/og-image.svg',
  twitterHandle: '@railmetro',
  publisher: 'RailMetro',
  authors: [{ name: 'RailMetro Team' }],
  creator: 'RailMetro',
  metadataBase: new URL('https://railmetro.com'),
  twitter: {
    creator: '@railmetro',
    site: '@railmetro'
  }
};

// Base metadata configuration
const baseMetadata = {
  authors: [{ name: 'RailMetro Team' }],
  creator: 'RailMetro',
  publisher: 'RailMetro',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
};

// Generate homepage metadata
export function generateHomepageMetadata(): Metadata {
  const title = 'Rail Metro - Find Metro Routes, Fares, Maps & Station Info';
  const description = 'Search rail metro routes, fares, timings & real-time directions across India. Delhi, Mumbai, Bangalore & 18 more cities. View route maps, distances and station info.';
  const keywords = 'railmetro, rail metro, metro route finder, metro fare calculator, metro route maps, metro station info,Delhi Metro, Mumbai Metro, Bangalore Metro, India metro, public transport, metro map, metro timing, route planner';
  const canonicalUrl = seoConfig.baseUrl;

  return {
    title,
    description,
    keywords,
    authors: baseMetadata.authors,
    creator: baseMetadata.creator,
    publisher: baseMetadata.publisher,
    formatDetection: baseMetadata.formatDetection,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
    metadataBase: new URL(seoConfig.baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: seoConfig.siteName,
      images: [{
        url: seoConfig.defaultImage,
        width: 1200,
        height: 630,
        alt: title,
      }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoConfig.defaultImage],
      creator: seoConfig.twitterHandle,
      site: seoConfig.twitterHandle,
    },
  };
}

// Generate static page metadata
export function generateStaticPageMetadata(
  pageType: 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer' | 'metro-maps' | 'metro-routes',
  customTitle?: string,
  customDescription?: string
): Metadata {
  const pageConfig = {
    about: {
      title: 'About RailMetro - India\'s Premier Metro Route & Fare Guide',
      description: 'Learn about RailMetro, your trusted companion for metro route planning & fare calculation across 18+ Indian cities. Discover our mission to simplify urban transport.',
      keywords: 'about RailMetro, railmetro.com, metro route planner, Indian metro systems, public transport guide, urban mobility, metro app'
    },
    contact: {
      title: 'Contact RailMetro - Get Help with Metro Routes & Fares',
      description: 'Contact RailMetro team for support, feedback, or partnership inquiries. Get help with metro route planning, fare calculations, and technical assistance.',
      keywords: 'contact RailMetro, metro support, customer service, feedback, partnership, metro help'
    },
    privacy: {
      title: 'Privacy Policy - RailMetro Metro Route & Fare Finder',
      description: 'Read RailMetro\'s privacy policy to understand how we protect your data while providing metro route planning and fare calculation services across India.',
      keywords: 'privacy policy, data protection, RailMetro privacy, user data, metro app privacy'
    },
    terms: {
      title: 'Terms of Service - RailMetro Metro Route & Fare Guide',
      description: 'Review RailMetro\'s terms of service for using our metro route finder and fare calculator. Understand your rights and responsibilities as a user.',
      keywords: 'terms of service, user agreement, RailMetro terms, metro app terms, service conditions'
    },
    disclaimer: {
      title: 'Disclaimer - RailMetro Metro Route & Fare Information',
      description: 'Important disclaimer about RailMetro\'s metro route and fare information. Understand the accuracy and limitations of our metro data and services.',
      keywords: 'disclaimer, metro data accuracy, fare information, route accuracy, RailMetro disclaimer'
    },
    'metro-maps': {
      title: 'Metro Maps: Find Route Maps for Indian Metro Systems | RailMetro',
      description: 'Explore interactive metro maps for Delhi, Mumbai, Bangalore, Chennai & 18 Indian cities. High-resolution route maps with station details and line information.',
      keywords: 'metro maps, Delhi Metro map, Mumbai Metro map, Bangalore Metro map, interactive metro map, metro route map, station map'
    },
    'metro-routes': {
      title: 'Metro Routes: Search Route Information for Indian Metro Systems | RailMetro',
      description: 'Browse comprehensive metro route information for 18 Indian cities. Find detailed route guides, station lists, and connectivity information for all metro lines.',
      keywords: 'metro routes, metro lines, station information, metro connectivity, route guides, metro network'
    }
  };

  const config = pageConfig[pageType];
  const title = customTitle || config.title;
  const description = customDescription || config.description;
  const canonicalUrl = `${seoConfig.baseUrl}/${pageType === 'metro-maps' ? 'metro-maps' : pageType === 'metro-routes' ? 'metro-routes' : pageType}`;

  return {
    title,
    description,
    keywords: config.keywords,
    authors: baseMetadata.authors,
    creator: baseMetadata.creator,
    publisher: baseMetadata.publisher,
    formatDetection: baseMetadata.formatDetection,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
    metadataBase: new URL(seoConfig.baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: seoConfig.siteName,
      images: [{
        url: seoConfig.defaultImage,
        width: 1200,
        height: 630,
        alt: title,
      }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoConfig.defaultImage],
      creator: seoConfig.twitterHandle,
      site: seoConfig.twitterHandle,
    },
  };
}

// Generate route metadata for SEO
export function generateRouteMetadata(
  metro: Metro,
  route: ParsedRoute,
  routeSlug: string,
  additionalData?: {
    fare?: string;
    duration?: string;
    distance?: string;
  }
): Metadata {
  const { from, to } = route;
  const canonicalUrl = `${seoConfig.baseUrl}/${metro.id}/${routeSlug}`;
  
  // Create comprehensive title with keywords at the beginning
  const title = `Route From ${from} to ${to} Metro Station - ${metro.name}`;
  


  let description = `${metro.name} route between ${from} and ${to} metro station: Get route direction map, total stops, interchanges, fare info & travel time. `;
  
  
  // Ensure description is within 150-160 characters
  if (description.length > 160) {
    description = description.substring(0, 157) + '...';
  }
  
  // Generate keywords
  const keywords = [
    `${from} to ${to}`,
    `route from ${from} to ${to}`,
    `${from} metro station to ${to} metro station`,
    `${metro.city} metro`,
    from,
    to,
    'metro route',
    'metro fare',
    'metro directions',
    'public transport',
    `${metro.city} transport`,
    'metro map',
    'metro timing',
    'metro stations',
    'route finder',
    'metro planner'
  ].join(', ');
  
  // Generate structured data for rich snippets
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TravelAction',
    'name': title,
    'description': description,
    'fromLocation': {
      '@type': 'Place',
      'name': from,
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': metro.city,
        'addressCountry': 'IN'
      }
    },
    'toLocation': {
      '@type': 'Place',
      'name': to,
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': metro.city,
        'addressCountry': 'IN'
      }
    },
    'provider': {
      '@type': 'Organization',
      'name': metro.name,
      'url': canonicalUrl
    },
    'url': canonicalUrl
  };
  
  return {
    title,
    description,
    keywords,
    authors: baseMetadata.authors,
    creator: baseMetadata.creator,
    publisher: baseMetadata.publisher,
    formatDetection: baseMetadata.formatDetection,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
    metadataBase: new URL(seoConfig.baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: seoConfig.siteName,
      images: [
        {
          url: seoConfig.defaultImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoConfig.defaultImage],
      creator: seoConfig.twitterHandle,
      site: seoConfig.twitterHandle,
    },
    other: {
      'application/ld+json': JSON.stringify(structuredData),
    },
  };
}

// Generate metro page metadata
export function generateMetroMetadata(metro: Metro): Metadata {
  const canonicalUrl = `${seoConfig.baseUrl}/${metro.id}`;
  const title = `${metro.name} Route Finder & Fare Calculator - ${metro.city} Metro`;
  
  // Optimized description (150-160 characters)
  let description = `${metro.name} routes, fares & real-time info. ${metro.totalStations} stations, ${metro.totalLines} lines. Plan your ${metro.city} metro journey with live updates & directions.`;
  
  // Ensure description is within 150-160 characters
  if (description.length > 160) {
    description = `${metro.name} routes & fares. ${metro.totalStations} stations, ${metro.totalLines} lines. Plan your ${metro.city} metro journey with live updates.`;
  }
  
  const keywords = [
    metro.name,
    `${metro.city} metro`,
    'metro route finder',
    'metro fare calculator',
    'metro map',
    'metro stations',
    'public transport',
    metro.city,
    'metro timing',
    'metro directions',
    `${metro.city} transport`,
    'route planner'
  ].join(', ');
  
  return {
    title,
    description,
    keywords,
    authors: baseMetadata.authors,
    creator: baseMetadata.creator,
    publisher: baseMetadata.publisher,
    formatDetection: baseMetadata.formatDetection,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
    metadataBase: new URL(seoConfig.baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: seoConfig.siteName,
      images: [{
        url: seoConfig.defaultImage,
        width: 1200,
        height: 630,
        alt: title,
      }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoConfig.defaultImage],
      creator: seoConfig.twitterHandle,
      site: seoConfig.twitterHandle,
    },
  };
}

// Generate sitemap data for all routes
export function generateRouteSitemapData(metros: Metro[]): Array<{
  url: string;
  lastModified: Date;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
}> {
  const sitemapData: Array<{
    url: string;
    lastModified: Date;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    priority: number;
  }> = [];
  
  metros.forEach(metro => {
    // Add metro main page
    sitemapData.push({
      url: `${seoConfig.baseUrl}/${metro.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    });
    
    // Add sample routes (in real app, you'd generate all possible routes)
    const sampleRoutes = [
      'station-a-to-station-b',
      'central-to-airport',
      'city-center-to-railway-station'
    ];
    
    sampleRoutes.forEach(route => {
      sitemapData.push({
        url: `${seoConfig.baseUrl}/${metro.id}/${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.6
      });
    });
  });
  
  return sitemapData;
}

// Parse route slug to extract station names
export function parseRouteSlug(routeSlug: string): ParsedRoute | null {
  const parts = routeSlug.split('-to-');
  if (parts.length !== 2) return null;
  
  const fromSlug = parts[0];
  const toSlug = parts[1];
  
  const from = fromSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  const to = toSlug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return {
    from,
    to,
    fromSlug,
    toSlug
  };
}

// Generate route slug from station names
export function generateRouteSlug(from: string, to: string): string {
  const fromSlug = from.toLowerCase().replace(/\s+/g, '-');
  const toSlug = to.toLowerCase().replace(/\s+/g, '-');
  return `${fromSlug}-to-${toSlug}`;
}

// Generate breadcrumb structured data
export function generateBreadcrumbStructuredData(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': item.url
    }))
  };
}

export { seoConfig };