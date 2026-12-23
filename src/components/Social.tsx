import { Reveal } from './Reveal'

// A strip across the bottom of every page that links to Instagram (Claudette, 22 November 2026),
// with the other channels as plain links. NOT YET APPROVED: the line of wording.
export const SOCIALS = [
  { name: 'TikTok', href: 'https://www.tiktok.com/@unfussy.ai' },
  { name: 'YouTube', href: 'https://www.youtube.com/@unfussyai' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/unfussy-ai' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=1258531824000106' },
]

export function Social() {
  return (
    <section className="social" aria-label="Unfussy AI on social media">
      <div className="wrap">
        <Reveal>
          <p className="social__line">
            <span className="social__hello">Come and say hello</span>
            <a className="social__ig" href="https://www.instagram.com/unfussy.ai/" target="_blank" rel="noopener noreferrer">@unfussy.ai on Instagram</a>
          </p>
          <p className="social__more">{SOCIALS.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>)}</p>
        </Reveal>
      </div>
    </section>
  )
}
