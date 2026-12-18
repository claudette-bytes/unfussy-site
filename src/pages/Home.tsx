import Hero from '../components/Hero'
import WhatWeDoPreview from '../components/WhatWeDoPreview'
import StatementPreview from '../components/StatementPreview'
import Calculator from '../components/Calculator'
import Membership from '../components/Membership'
import PullUpAChair from '../components/PullUpAChair'
import Reviews from '../components/Reviews'
import { Seo } from '../components/Seo'

// The home page. On 22 November 2026 Claudette called the /preview version "spot on",
// so the home page now uses it and every inner page continues the same look.
export default function Home() {
  return (
    <div className="home preview">
      <Seo
        title="Unfussy AI | AI training and automation for small business, Sydney"
        description="AI training, team workshops and automation builds for small businesses without an IT team. Unfussy AI, based on Sydney's Northern Beaches."
        path="/"
        schema={[{ '@type': 'WebSite', name: 'Unfussy AI', url: 'https://unfussy.ai', inLanguage: 'en-AU' }]}
      />
      <Hero />
      <WhatWeDoPreview />
      <Reviews />
      <StatementPreview />
      <Calculator bg />
      <Membership />
      <PullUpAChair bg />
    </div>
  )
}
