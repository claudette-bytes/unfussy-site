import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValueEvent, useReducedMotion, useSpring } from 'motion/react'

// A number that rolls to its new value, like a scoreboard. Starts from zero when it first comes into view.
export function Rolling({ value, format }: { value: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const spring = useSpring(0, { stiffness: 70, damping: 16 })
  // The real value is in the page source for search engines; the roll starts once the page is live.
  const [shown, setShown] = useState(value)
  const started = useRef(false)

  useEffect(() => {
    if (!started.current) { started.current = true; if (!inView) setShown(0) }
    if (inView) spring.set(value)
  }, [inView, value, spring])
  useMotionValueEvent(spring, 'change', (v) => setShown(v))

  return <span ref={ref}>{format(reduce ? value : shown)}</span>
}
