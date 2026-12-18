import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

// Types itself out once. The untyped text holds its space so nothing jumps.
export function TypeOn({ text, delay = 0, speed = 26 }: { text: string; delay?: number; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    let i = 0
    let timer: ReturnType<typeof setInterval>
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1
        setN(i)
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }, delay * 1000)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [inView, reduce, text, delay, speed])

  const done = reduce || n >= text.length
  const shown = reduce ? text.length : n
  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, shown)}</span>
      {!done && <span className="caret" aria-hidden="true" />}
      <span aria-hidden="true" style={{ visibility: 'hidden' }}>{text.slice(shown)}</span>
    </span>
  )
}
