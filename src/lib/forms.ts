// Where the two forms send. Both go to the Unfussy CRM, which keeps the record:
// an enquiry is saved and emailed to hello@unfussy.ai; a newsletter sign-up is saved with consent,
// and the CRM's daily sync adds it to the Brevo newsletter list.
// The CRM needs its /public routes live and let through Cloudflare Access for these to arrive.
const CRM = 'https://unfussy-crm.claudette-297.workers.dev/public'

export async function sendForm(kind: 'enquiry' | 'subscribe', data: Record<string, unknown>): Promise<boolean> {
  // A hidden field real people never fill in. A filled one is a robot, so it is quietly dropped.
  if (data.website) return true
  try {
    const res = await fetch(`${CRM}/${kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, page: location.pathname }) })
    return res.ok
  } catch {
    return false
  }
}
