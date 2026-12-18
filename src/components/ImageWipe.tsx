import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

// A colour panel wipes away to reveal the photo, which settles from a slight zoom.
export function ImageWipe({ src, alt, tone = 'sea', className, ratio = '4 / 3' }: { src: string; alt: string; tone?: 'sea' | 'clay' | 'ink'; className?: string; ratio?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const show = reduce || inView
  return (
    <div ref={ref} className={`imgwipe ${className ?? ''}`} style={{ aspectRatio: ratio }}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={false}
        animate={{ scale: show ? 1 : 1.18 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className={`imgwipe__panel imgwipe__panel--${tone}`}
        aria-hidden="true"
        initial={false}
        animate={{ clipPath: show ? 'inset(0 0 0 100%)' : 'inset(0 0 0 0%)' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
      />
    </div>
  )
}
