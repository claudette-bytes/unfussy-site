// Page title, description and structured data. React 19 lifts title, meta and link into the head.
export const SITE = 'https://unfussy.ai'

// Where Unfussy works. Used by the organisation and by every service.
export const AREAS = [
  { '@type': 'Place', name: "Northern Beaches, Sydney" },
  { '@type': 'City', name: 'Sydney' },
  { '@type': 'City', name: 'Cairns' },
  { '@type': 'Country', name: 'Australia' },
  { '@type': 'Place', name: 'Worldwide' },
]

// What Unfussy does, so search engines and AI assistants file it under both consulting and training.
const SERVICES = [
  { name: 'AI consulting for small business', serviceType: 'AI consulting', url: `${SITE}/builds` },
  { name: 'AI automation and AI agent builds', serviceType: 'AI automation', url: `${SITE}/builds` },
  { name: 'AI training for teams and workplaces', serviceType: 'AI training', url: `${SITE}/corporate` },
  { name: 'AI courses for beginners and business owners', serviceType: 'AI courses', url: `${SITE}/courses` },
]

export const ORG = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE}/#org`,
  name: 'Unfussy AI',
  url: SITE,
  logo: `${SITE}/favicon.svg`,
  image: `${SITE}/og.png`,
  email: 'hello@unfussy.ai',
  description: 'AI consultants and AI trainers for small business. Unfussy AI runs AI courses and team training, and builds AI automations and agents for businesses without an IT team. Working worldwide from Sydney\'s Northern Beaches.',
  areaServed: AREAS,
  address: { '@type': 'PostalAddress', addressLocality: 'Northern Beaches, Sydney', addressRegion: 'NSW', addressCountry: 'AU' },
  knowsAbout: ['Artificial intelligence', 'AI consulting', 'AI training', 'AI automation', 'AI agents', 'Generative AI', 'ChatGPT', 'Claude', 'Prompt writing', 'Small business operations'],
  sameAs: ['https://www.instagram.com/unfussy.ai/', 'https://www.tiktok.com/@unfussy.ai', 'https://www.youtube.com/@unfussyai', 'https://www.linkedin.com/company/unfussy-ai', 'https://www.facebook.com/profile.php?id=1258531824000106'],
  founder: [
    { '@type': 'Person', '@id': `${SITE}/about#bel`, name: 'Bel Roets', jobTitle: 'Co-founder, AI consultant and trainer', worksFor: { '@id': `${SITE}/#org` }, url: `${SITE}/about` },
    { '@type': 'Person', '@id': `${SITE}/about#claudette`, name: 'Claudette Good', jobTitle: 'Co-founder, AI consultant and trainer', worksFor: { '@id': `${SITE}/#org` }, url: `${SITE}/about` },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Unfussy AI services',
    itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', ...s, provider: { '@id': `${SITE}/#org` }, areaServed: AREAS } })),
  },
}

export function Seo({ title, description, path, schema, noindex }: { title: string; description: string; path: string; schema?: object[]; noindex?: boolean }) {
  const url = `${SITE}${path === '/' ? '/' : `/${path.replace(/^\//, '')}`}`
  const graph = { '@context': 'https://schema.org', '@graph': [ORG, ...(schema ?? [])] }
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Unfussy AI" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:image" content={`${SITE}/og.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
    </>
  )
}
