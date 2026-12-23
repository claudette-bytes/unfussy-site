import { useState } from 'react'

// What Claude says, and what it means. Claudette and Bel's own words from the garden reel,
// 27 November 2026 (claude/her-words.md in the unfussy-crm repo). Never add a line they did not say.
export const SAYS: [string, string][] = [
  ['Great question.', 'You\'ve asked this four times.'],
  ['Certainly, here\'s a concise summary.', 'Here are nine paragraphs.'],
  ['Here\'s a more natural version.', 'It\'s added three dashes and the word delve.'],
  ['Great catch.', 'You found the mistake. It\'s delighted.'],
  ['You\'re absolutely right. I apologise.', 'It will do it again.'],
  ['I\'ve made the changes you asked for.', 'And a few you didn\'t.'],
]

export function Says({ small }: { small?: boolean }) {
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const [says, means] = SAYS[i]
  const next = () => { if (open) { setI((i + 1) % SAYS.length); setOpen(false) } else setOpen(true) }
  return (
    <div className={`says${small ? ' says--small' : ''}`}>
      <p className="says__who">What AI says</p>
      <p className="says__line">{says}</p>
      <p className="says__who says__who--means">What it means</p>
      <p className={`says__line says__line--means${open ? ' is-open' : ''}`} aria-live="polite">{open ? means : <span aria-hidden="true">&nbsp;</span>}</p>
      <button type="button" className="says__btn" onClick={next}>{open ? 'Give me another' : 'Translate it'}</button>
    </div>
  )
}
