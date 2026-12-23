import Hero from '../components/Hero'
import WhatWeDoPreview from '../components/WhatWeDoPreview'
import StatementPreview from '../components/StatementPreview'
import Calculator from '../components/Calculator'
import Membership from '../components/Membership'
import PullUpAChair from '../components/PullUpAChair'
import Dates from '../components/Dates'
import { Seo } from '../components/Seo'

// The home page. On 22 November 2026 Claudette called the /preview version "spot on",
// so the home page now uses it and every inner page continues the same look.
export default function Home() {
  return (
    <div className="home preview">
      <Seo
        title="AI consultants and AI trainers for small business, Sydney | Unfussy AI"
        description="Unfussy AI are AI consultants and trainers for small business. Team training, AI courses and automations built for you, worldwide from Sydney's Northern Beaches."
        path="/"
        schema={[{ '@type': 'WebSite', name: 'Unfussy AI', url: 'https://unfussy.ai', inLanguage: 'en-AU' }]}
      />
      <Hero />
      <WhatWeDoPreview />
      <StatementPreview />
      <Calculator bg />
      {/* Dates moved below the calculator, Claudette 18 Dec 2026, so the top leads with team training and builds. */}
      <section className="band home-dates" data-tint="var(--paper)">
        <div className="wrap"><Dates /></div>
      </section>
      <Membership />
      <PullUpAChair bg />
    </div>
  )
}
