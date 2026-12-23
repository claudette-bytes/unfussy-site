import { Seo } from '../components/Seo'
import { usePageTone } from './SitePage'

// Wording approved by Claudette, 23 November 2026. It states only what the site and the booking flow do,
// and covers what the OAIC lists for a privacy policy (who we are, what and why, who it goes to, overseas, access, complaints).
export default function Privacy() {
  usePageTone('privacy')
  return (
    <div className="pg">
      <Seo title="Privacy | Unfussy AI" description="What Unfussy AI collects when you book, enquire or join the newsletter, and how to have it changed or removed." path="privacy" />
      <article className="pg-sec pg-article" data-tint="var(--paper)" data-bg="W">
        <div className="wrap pg-article__in">
          <h1 className="pg-article__title">Privacy</h1>
          <p>Unfussy AI is run by Bel and Claudette. This page says what we collect and what we do with it.</p>
          <h2>What we collect</h2>
          <p>When you send an enquiry, we keep what you type into the form, such as your name, email, phone number and what your business does.</p>
          <p>When you join the newsletter, we keep your email address and the fact that you asked to hear from us.</p>
          <p>When you join the community wait list, we keep your email address, tell you when it opens, and add you to the newsletter.</p>
          <p>When you book a course, Stripe takes the payment. We receive your name, email, phone number, business name and what you booked. Your card details stay with Stripe.</p>
          <h2>What we use it for</h2>
          <p>We use it to reply to you, run the course you booked, and send the newsletter if you asked for it.</p>
          <h2>Where it is kept</h2>
          <p>Your details are kept in our own customer records. Newsletter emails are sent through Brevo. Payments are handled by Stripe.</p>
          <p>Brevo and Stripe may store your details outside Australia.</p>
          <h2>Leaving the newsletter</h2>
          <p>Every newsletter has an unsubscribe link, and it works straight away.</p>
          <h2>Seeing, changing or removing your details</h2>
          <p>Email <a href="mailto:hello@unfussy.ai">hello@unfussy.ai</a> and we will sort it out.</p>
          <h2>If something is not right</h2>
          <p>If you are unhappy with how we have handled your details, email <a href="mailto:hello@unfussy.ai">hello@unfussy.ai</a> first. If we cannot sort it out, you can contact the Office of the Australian Information Commissioner.</p>
        </div>
      </article>
    </div>
  )
}
