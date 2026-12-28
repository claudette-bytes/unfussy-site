import Hero from '../components/Hero'
import WhatWeDoPreview from '../components/WhatWeDoPreview'
import StatementPreview from '../components/StatementPreview'
import Calculator from '../components/Calculator'
import PullUpAChair from '../components/PullUpAChair'
import Reviews from '../components/Reviews'
import Built from '../components/Built'
import KeepInTouch from '../components/KeepInTouch'
import { useRef } from 'react'
import { PageThread } from '../components/PageThread'
import { Seo } from '../components/Seo'

// The home page. On 22 November 2026 Claudette called the /preview version "spot on",
// so the home page now uses it and every inner page continues the same look.
export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  return (
    <div className="home preview" ref={root}>
      <PageThread host={root} />
      <Seo
        title="Unfussy AI | AI training and automation for small business, Sydney"
        description="AI training, team workshops and automation builds for small businesses without an IT team. Unfussy AI, based on Sydney's Northern Beaches."
        path="/"
        schema={[{ '@type': 'WebSite', name: 'Unfussy AI', url: 'https://unfussy.ai', inLanguage: 'en-AU' }]}
      />
      <Hero />
      <WhatWeDoPreview />
      <Built />
      <Reviews />
      <StatementPreview />
      <Calculator bg />
      <PullUpAChair bg />
      <KeepInTouch />
    </div>
  )
}
