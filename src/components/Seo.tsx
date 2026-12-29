// Page title, description and structured data. React 19 lifts title, meta and link into the head.
export const SITE = 'https://unfussy.ai'

// Full names and LinkedIn for the two founders, approved by Claudette 29 December 2026 (Bel, not Belinda).
export const PEOPLE = {
  bel: { '@id': `${SITE}/about#bel`, name: 'Bel Roets', givenName: 'Bel', familyName: 'Roets', sameAs: ['https://www.linkedin.com/in/belindaodwyer/'] },
  claudette: { '@id': `${SITE}/about#claudette`, name: 'Claudette Good', givenName: 'Claudette', familyName: 'Good', sameAs: ['https://www.linkedin.com/in/claudette-good-4038014a/'] },
}

export const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'Unfussy AI',
  url: SITE,
  email: 'hello@unfussy.ai',
  description: 'AI training, team workshops and automation builds for small businesses without an IT team.',
  areaServed: 'Australia',
  address: { '@type': 'PostalAddress', addressLocality: 'Northern Beaches, Sydney', addressRegion: 'NSW', addressCountry: 'AU' },
  sameAs: ['https://www.instagram.com/unfussy.ai/', 'https://www.tiktok.com/@unfussy.ai', 'https://www.youtube.com/@unfussyai', 'https://www.linkedin.com/company/unfussy-ai', 'https://www.facebook.com/unfussyai/', 'https://share.google/oexcCBhwuDWcPRi2t'],
  founder: [{ '@type': 'Person', ...PEOPLE.bel, jobTitle: 'Co-founder' }, { '@type': 'Person', ...PEOPLE.claudette, jobTitle: 'Co-founder' }],
  knowsAbout: ['AI training', 'AI for small business', 'AI automation', 'AI agents', 'Claude', 'ChatGPT', 'Business admin and operations'],
  contactPoint: { '@type': 'ContactPoint', email: 'hello@unfussy.ai', contactType: 'customer service', areaServed: 'AU', availableLanguage: 'en-AU' },
  logo: `${SITE}/logo.png`,
  image: `${SITE}/og.png`,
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
