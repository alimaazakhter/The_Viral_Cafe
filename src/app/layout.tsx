import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'The Viral Cafe | Premium Cafe & Coffee Destination in Ahmedabad',
  description: 'Savor artisanal specialty coffee, gourmet crispy burgers, penne pesto pasta, and chocolate-loaded waffles at The Viral Cafe on Sindhu Bhavan Road, Ahmedabad. Rated 4.7 on Google.',
  keywords: 'The Viral Cafe, Cafe in Ahmedabad, Coffee shop Sindhu Bhavan Road, Best coffee Ahmedabad, Waffles Ahmedabad, Burgers Bodakdev, Gujarat cafe',
  authors: [{ name: 'The Viral Cafe' }],
  metadataBase: new URL('https://theviralcafe.com'),
  openGraph: {
    title: 'The Viral Cafe | Premium Coffee & Gourmet Eats',
    description: 'Experience cozy vibes, premium coffee, and gourmet dishes at Ahmedabad’s favorite aesthetic hangout. Rated 4.7 ★ on Google.',
    url: 'https://theviralcafe.com',
    siteName: 'The Viral Cafe',
    images: [
      {
        url: '/images/unnamed (3).webp',
        width: 1200,
        height: 630,
        alt: 'The Viral Cafe Ambience and Gourmet Dining',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Viral Cafe | Premium Coffee & Dining',
    description: 'Aesthetic corners and exceptional flavors in Ahmedabad. Visit us on Sindhu Bhavan Road today!',
    images: ['/images/unnamed (3).webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured JSON-LD Local Business Schema
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    'name': 'The Viral Cafe',
    'image': 'https://theviralcafe.com/images/unnamed (3).webp',
    '@id': 'https://theviralcafe.com',
    'url': 'https://theviralcafe.com',
    'telephone': '+919876543210',
    'priceRange': '₹₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Shop No. 5, Safal Pegasus, Sindhu Bhavan Road, Bodakdev',
      'addressLocality': 'Ahmedabad',
      'addressRegion': 'Gujarat',
      'postalCode': '380054',
      'addressCountry': 'IN',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 23.034866,
      'longitude': 72.506426,
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      'opens': '11:00',
      'closes': '23:00',
    },
    'sameAs': [
      'https://www.instagram.com',
      'https://www.facebook.com',
    ],
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.7',
      'reviewCount': '37',
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Inject Local Business Schema JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0a0908] text-[#faf6f0]">
        {children}
      </body>
    </html>
  );
}
