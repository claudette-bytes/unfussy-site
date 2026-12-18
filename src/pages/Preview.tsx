import Hero from '../components/Hero'
import WhatWeDoPreview from '../components/WhatWeDoPreview'
import StatementPreview from '../components/StatementPreview'
import Calculator from '../components/Calculator'
import Membership from '../components/Membership'
import PullUpAChair from '../components/PullUpAChair'
import { Seo } from '../components/Seo'

// Test page for the OnEarth and flow line ideas. The home page is untouched until Claudette approves.
export default function Preview() {
  return (
    <div className="home preview">
      <Seo title="Preview | Unfussy AI" description="A test page." path="/preview" noindex />
      <Hero />
      <WhatWeDoPreview />
      <StatementPreview />
      <Calculator bg />
      <Membership />
      <PullUpAChair bg />
    </div>
  )
}
