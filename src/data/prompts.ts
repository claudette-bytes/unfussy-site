// Example requests for the moving card at the top of each inner page.
// Approved by Claudette 30 November 2026: each card shows something people don't know AI can do.
export type Prompt = { ask: string; reply: string; note?: string }
export const PROMPTS: Record<string, Prompt[]> = {
  "courses/your-first-ai": [
    { ask: "Here are my last 20 emails. Learn how I write, then answer this complaint as me.", reply: "Done. It sounds like you, warm and straight to the point, and it offers the fix before they ask." },
    { ask: "Read this 40 page lease and tell me what could cost me money.", reply: "Three things. You pay for the air con, rent rises 5% a year, and renewing means paying their legal fees." },
    { ask: "Interview me about my business, one question at a time, then write my About page.", reply: "First question. What made you start, and who were you hoping to help?" },
  ],
  "courses/agents-and-automations": [
    { ask: "Every morning before I'm up, read my inbox and calendar and plan my day.", reply: "Your brief is ready. Two meetings, three replies drafted, and Jo's quote is first because it's due today.", note: "Runs on its own every morning at 6am" },
    { ask: "When someone books, add them to my list, send the welcome and set their reminder.", reply: "Four bookings this week. Each one had its welcome within a minute.", note: "Runs every time someone books" },
    { ask: "Check everything against my price list before it goes out.", reply: "Caught one. Sam's quote had last year's price. Fixed, and held for your yes.", note: "Checks every quote before it goes out" },
  ],
  "courses/put-ai-to-work": [
    { ask: "Learn how I write quotes from these five, then write the next one from this phone call.", reply: "Drafted in your layout and your words, with the two extras you always add." },
    { ask: "Use my brand kit in Canva and make this week's three posts from my notes.", reply: "Three posts in your colours and fonts, waiting in Canva for you." },
    { ask: "Look at my last month and tell me where my time actually went.", reply: "Eleven hours in meetings, six on quotes, two on marketing. Want me to take the quotes?" },
  ],
  "courses/diy-pa": [
    { ask: "Plan my week around school pick-ups, footy training and two client calls.", reply: "Both calls fit Tuesday and Thursday mornings, and you're clear by 2.45 every day." },
    { ask: "Watch my inbox and only interrupt me when it's actually urgent.", reply: "Two today that can't wait. Everything else is sorted for later." },
    { ask: "Every Sunday night, tell me what's coming and what I need to buy.", reply: "Big week. Three appointments, one birthday, and the shopping list is in your notes." },
  ],
  "corporate": [
    { ask: "Using our policies and our tone, draft replies to this morning's 12 patient emails.", reply: "Twelve drafts ready, each checked against your policies. Two need a clinician and are flagged at the top." },
    { ask: "Turn this meeting recording into actions with a name and date on each, then send them.", reply: "Seven actions, each with an owner and a date, sent to the team." },
    { ask: "Write our new starter guide from how we actually do things.", reply: "Eight steps in your words, ready for Monday." },
  ],
  "builds": [
    { ask: "When someone books online, invoice the deposit, add them to the CRM and brief the team.", reply: "Booked, invoiced and briefed in under a minute, without you touching it." },
    { ask: "Read every job application, score it against our checklist and reply to each one.", reply: "Forty read. Six strong matches shortlisted, and everyone has a reply in your voice." },
    { ask: "Every Monday, pull last week's sales, bookings and reviews into one page.", reply: "Your Monday page is ready. Sales up 8%, and one review needs a reply." },
  ],
}
