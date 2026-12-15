import { motion, useMotionValue, useSpring } from 'motion/react'
import type { ReactNode, MouseEvent } from 'react'

const ease = [0.16, 1, 0.3, 1] as const

export function Reveal({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Heading whose words rise out of a mask. The heading itself is observed (not the masked words). */
export function SplitHeading({ text, className = '', as: Tag = 'h2', accent }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3'; accent?: string[] }) {
  const words = text.split(' ')
  const M = motion[Tag]
  return (
    <M className={className} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-top">
          <motion.span
            className={`inline-block ${accent?.includes(w) ? 'text-amber italic' : ''}`}
            variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 1.1, ease } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </M>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-mute ${className}`}>
      <span className="h-px w-8 bg-amber" />
      {children}
    </p>
  )
}

/** Button that is pulled toward the cursor. */
export function Magnetic({ children, href, variant = 'amber', className = '', onClick }: { children: ReactNode; href?: string; variant?: 'amber' | 'ghost' | 'bone'; className?: string; onClick?: () => void }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 }), sy = useSpring(y, { stiffness: 220, damping: 15 })
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3)
    y.set((e.clientY - r.top - r.height / 2) * 0.4)
  }
  const reset = () => { x.set(0); y.set(0) }
  const styles = {
    amber: 'bg-amber text-ink hover:bg-bone',
    bone: 'bg-bone text-ink hover:bg-amber',
    ghost: 'border border-white/15 text-bone hover:border-amber hover:text-amber',
  }[variant]
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-300 ${styles} ${className}`
  const inner = (
    <>
      {children}
      <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </>
  )
  return href ? (
    <motion.a href={href} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={reset} className={cls} data-cursor="hover">{inner}</motion.a>
  ) : (
    <motion.button type="button" onClick={onClick} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={reset} className={cls} data-cursor="hover">{inner}</motion.button>
  )
}
