import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// A silent looping clip of our own footage. It loads when it is near the screen, plays while it is on screen,
// always has a pause button, and starts as a still photo when motion is off.
export function Clip({ src, poster, label, className = '', eager }: { src: string; poster: string; label: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [near, setNear] = useState(false)
  useEffect(() => { if (reduce) setPaused(true) }, [reduce])
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setNear(true)
      if (e.isIntersecting && !paused) v.play().catch(() => {})
      else v.pause()
    }, { rootMargin: '120px' })
    io.observe(v)
    return () => io.disconnect()
  }, [paused, near])
  return (
    <div className={`clip ${className}`}>
      <video ref={ref} src={near ? src : undefined} poster={poster} muted loop playsInline preload={eager ? 'auto' : 'none'} aria-label={label} />
      <button type="button" className="clip__btn" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}<span className="sr-only"> the clip</span></button>
    </div>
  )
}
