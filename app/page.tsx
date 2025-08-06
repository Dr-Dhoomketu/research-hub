import { Metadata } from 'next'
import JournalLibrary from './components/JournalLibrary'
import { JsonLd } from './components/JsonLd'

export const metadata: Metadata = {
  title: 'Home - Journal Library',
  description: 'Discover and explore comprehensive academic journals and research papers across technology, environment, psychology, and more.',
  alternates: {
    canonical: 'https://your-domain.com',  // Replace with your actual domain
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://your-domain.com'  // Replace with your actual domain
    }
  ]
}

export default function Home() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JournalLibrary />
    </>
  )
}
