import { Metro } from '@/data/metros';

// Generate JSON-LD structured data for the homepage
export function generateHomePageStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'RailMetro - Indian Metro Guide',
    description: 'Your comprehensive guide to Indian metro systems with routes, fares, and real-time information',
    url: 'https://railmetro.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://railmetro.com/search?q={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    },
    publisher: {
      '@type': 'Organization',
      name: 'RailMetro',
      url: 'https://railmetro.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://railmetro.com/icons/icon-512x512.png'
      }
    },
    sameAs: [
      'https://twitter.com/railmetro',
      'https://facebook.com/railmetro',
      'https://instagram.com/railmetro'
    ]
  };
}

// Generate JSON-LD structured data for metro pages
export function generateMetroPageStructuredData(metro: Metro) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: metro.name,
    description: metro.description,
    url: `https://railmetro.com/${metro.id}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: metro.city,
      addressCountry: 'IN'
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Total Stations',
        value: metro.totalStations
      },
      {
        '@type': 'PropertyValue',
        name: 'Number of Lines',
        value: metro.totalLines
      },
      {
        '@type': 'PropertyValue',
        name: 'Operational Since',
        value: metro.operationalSince
      }
    ],
    provider: {
      '@type': 'Organization',
      name: 'RailMetro',
      url: 'https://railmetro.com'
    }
  };
}

// Generate JSON-LD structured data for route pages
export function generateRoutePageStructuredData(
  metro: Metro,
  fromStation: string,
  toStation: string,
  routeData: {
    fare: string;
    duration: string;
    distance: string;
  }
) {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAction",
    "name": `${fromStation} to ${toStation} - ${metro.name}`,
    "description": `Metro route from ${fromStation} to ${toStation} on ${metro.name}. Travel time: ${routeData.duration}, Distance: ${routeData.distance}, Fare: ${routeData.fare}`,
    "distance": routeData.distance,
    "fromLocation": {
      "@type": "Place",
      "name": `${fromStation} Metro Station`,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": {
          "@type": "Country",
          "name": "IN"
        }
      }
    },
    "toLocation": {
      "@type": "Place",
      "name": `${toStation} Metro Station`,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": {
          "@type": "Country",
          "name": "IN"
        }
      }
    },
    "agent": {
      "@type": "Organization",
      "name": metro.name,
      "url": `https://railmetro.com/${metro.id}`
    }
  };
}


// Generate breadcrumb structured data
export function generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

// Generate FAQ structured data
export function generateFAQStructuredData() {
  const faqs = [
    {
      question: 'How do I find metro routes between stations?',
      answer: 'Use our search feature on the homepage to enter your origin and destination stations. We\'ll show you the best route with fare and timing information.'
    },
    {
      question: 'Are metro fares the same for all distances?',
      answer: 'No, metro fares vary based on the distance traveled. Longer journeys typically cost more than shorter ones.'
    },
    {
      question: 'Can I use this app offline?',
      answer: 'Yes! RailMetro is a Progressive Web App (PWA) that works offline. Install it on your device for quick access even without internet.'
    },
    {
      question: 'Which metro systems are covered?',
      answer: 'We cover all major Indian metro systems including Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Kolkata, and 12 other cities.'
    }
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

// Generate structured data for metro station pages
export function generateStationStructuredData(stationData: {
  stationName: string;
  metroName: string;
  metroId: string;
  stationId: string;
  city: string;
  url: string;
  mapUrl?: string;
  operationalSince?: string;
  totalStations?: number;
  totalLines?: number;
}) {
  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'TrainStation',
    name: `${stationData.stationName} Metro Station`,
    description: `${stationData.stationName} is a metro station on the ${stationData.metroName} network in ${stationData.city}, providing convenient access to various city destinations with modern facilities and accessibility features.`,
    url: stationData.url,
    identifier: stationData.stationId,
    address: {
      '@type': 'PostalAddress',
      addressLocality: stationData.city,
      addressRegion: stationData.city,
      addressCountry: 'IN'
    },
    containedInPlace: {
      '@type': 'City',
      name: stationData.city,
      addressCountry: 'IN'
    },
    provider: {
      '@type': 'Organization',
      name: stationData.metroName,
      description: `${stationData.metroName} metro system serving ${stationData.city}`,
      url: `https://railmetro.com/${stationData.metroId}`
    },
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Wheelchair Accessible',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Escalators',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Elevators',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Restrooms',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Parking',
        value: true
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Security',
        value: true
      }
    ],
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Station Type',
        value: 'Metro Station'
      },
      {
        '@type': 'PropertyValue',
        name: 'Transportation Mode',
        value: 'Metro Rail'
      },
      {
        '@type': 'PropertyValue',
        name: 'Operational Status',
        value: 'Operational'
      },
      {
        '@type': 'PropertyValue',
        name: 'Platform Type',
        value: 'Underground/Elevated'
      }
    ],
    potentialAction: [
      {
        '@type': 'TravelAction',
        name: `Find routes from ${stationData.stationName}`,
        description: `Discover all possible metro routes and destinations from ${stationData.stationName} station`
      },
      {
        '@type': 'SearchAction',
        name: 'Search metro routes',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `https://railmetro.com/${stationData.metroId}?from=${stationData.stationId}&to={destination_station}`
        },
        'query-input': 'required name=destination_station'
      }
    ],
    isAccessibleForFree: true,
    publicAccess: true
  };

  // Add optional properties if available
  if (stationData.mapUrl) {
    baseStructuredData['hasMap'] = {
      '@type': 'Map',
      url: stationData.mapUrl,
      name: `${stationData.metroName} Route Map`
    };
  }

  if (stationData.operationalSince) {
    baseStructuredData.additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Metro System Since',
      value: stationData.operationalSince
    });
  }

  if (stationData.totalStations) {
    baseStructuredData.additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Total Network Stations',
      value: stationData.totalStations.toString()
    });
  }

  if (stationData.totalLines) {
    baseStructuredData.additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Total Network Lines',
      value: stationData.totalLines.toString()
    });
  }

  return baseStructuredData;
}

// Generate organization structured data
export function generateOrganizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RailMetro',
    url: 'https://railmetro.com',
    logo: 'https://railmetro.com/icons/icon-512x512.png',
    description: 'Your comprehensive guide to Indian metro systems',
    foundingDate: '2024',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'support@railmetro.com'
    },
    sameAs: [
      'https://twitter.com/railmetro',
      'https://facebook.com/railmetro',
      'https://instagram.com/railmetro'
    ]
  };
}