// Upcoming dates, confirmed by Claudette 20 October 2026. Change dates and prices here.
export type Event = {
  date: string // YYYY-MM-DD
  title: string
  length: string
  time: string
  place: string
  price: string
  book?: string
}

export const events: Event[] = [
  {
    date: '2026-11-12',
    title: 'Your First AI',
    length: 'Beginner',
    time: 'Time to come',
    place: 'Avalon Beach',
    price: '$249',
  },
  {
    date: '2027-03-11',
    title: 'Kitchen Table in the City',
    length: 'Full day',
    time: 'Time to come',
    place: 'Sydney CBD',
    price: 'Price to come',
  },
]
