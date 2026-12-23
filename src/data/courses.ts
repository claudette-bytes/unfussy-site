// The four 2027 courses. Wording approved by Claudette 22 November 2026; it comes from src/data/pages.json.
export type Course = {
  slug: string
  title: string
  blurb: string
  facts: string[]
}

export const courses: Course[] = [
  {
    "slug": "your-first-ai",
    "title": "Your First AI",
    "blurb": "For anyone who wants to get to know AI and set it up properly, the first time.",
    "facts": [
      "In person, three hours, $199",
      "Online, two hours, $49"
    ]
  },
  {
    "slug": "agents-and-automations",
    "title": "Agents & Automations",
    "blurb": "For anyone who knows the basics and wants AI to take some real work off their plate.",
    "facts": [
      "In person, three hours, $349",
      "Online, two hours, $99"
    ]
  },
  {
    "slug": "put-ai-to-work",
    "title": "Put AI to Work",
    "blurb": "For anyone ready to set AI up across their whole business. A full day of more detailed material, with your own dashboard by 4pm.",
    "facts": [
      "9am to 4pm, $799",
      "Lunch is included"
    ]
  },
  {
    "slug": "diy-pa",
    "title": "DIY PA",
    "blurb": "For anyone who'd love a PA and would happily set one up themselves.",
    "facts": [
      "Two hours, $99"
    ]
  }
]
