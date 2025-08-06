import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { JsonLd } from './components/JsonLd'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'),  // Replace with your actual domain
  title: {
    default: 'Journal Library - Academic Research Hub',
    template: '%s | Journal Library'
  },
  description: 'Explore comprehensive academic journals and research papers across technology, environment, psychology, and more. Your gateway to scholarly knowledge.',
  keywords: ['academic journals', 'research papers', 'scholarly articles', 'peer review', 'academic publishing', 'scientific literature'],
  authors: [{ name: 'Journal Library Team' }],
  creator: 'Journal Library',
  publisher: 'Journal Library',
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
    url: 'https://your-domain.com',  // Replace with your actual domain
    title: 'Journal Library - Academic Research Hub',
    description: 'Explore comprehensive academic journals and research papers across multiple disciplines.',
    siteName: 'Journal Library',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Journal Library - Academic Research Hub',
    description: 'Explore comprehensive academic journals and research papers across multiple disciplines.',
  },
  verification: {
    google: 'your-google-verification-code',  // Replace with your Google verification code
  },
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Journal Library',
  url: 'https://your-domain.com',  // Replace with your actual domain
  description: 'Comprehensive academic journal and research paper library',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://your-domain.com/search?q={search_term_string}',  // Replace with your actual domain
    'query-input': 'required name=search_term_string'
  }
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Journal Library',
  url: 'https://your-domain.com',  // Replace with your actual domain
  logo: 'https://your-domain.com/logo.png',  // Replace with your logo URL
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-555-123-4567',
    contactType: 'customer service',
    email: 'info@journallibrary.com'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={organizationJsonLd} />
        <link rel="canonical" href="https://your-domain.com" />  // Replace with your actual domain
        {/* Google Scholar meta tags */}
        <meta name="citation_title" content="Journal Library - Academic Research Hub" />
        <meta name="citation_author" content="Journal Library Team" />
        <meta name="citation_publication_date" content="2024" />
        <meta name="citation_journal_title" content="Journal Library" />
        <meta name="citation_publisher" content="Journal Library" />
        <meta name="dc.title" content="Journal Library - Academic Research Hub" />
        <meta name="dc.creator" content="Journal Library Team" />
        <meta name="dc.publisher" content="Journal Library" />
        <meta name="dc.type" content="Text" />
        <meta name="dc.format" content="text/html" />
        <meta name="dc.language" content="en" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
