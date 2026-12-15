import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useInView, useMedia, hasWebGL } from '../hooks'
import { EMAIL, PHONE, socials } from '../data'
import { Eyebrow, Magnetic } from './ui'

const ContactScene = lazy(() => import('../three/ContactScene'))

export default function Contact() {
  const [ref, inView] = useInView<HTMLElement>('200px')
  const mobile = useMedia('(max-width: 767px)')
  const reduce = useMedia('(prefers-reduced-motion: reduce)')
  const [gl, setGl] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => setGl(hasWebGL()), [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const nameY = useTransform(scrollYProgress, [0.4, 1], ['60%', '0%'])

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* ignore */ }
  }

  return (
    <footer ref={ref} id="contact" className="relative overflow-hidden border-t border-white/10 pt-28 md:pt-36">
      <div className="absolute inset-0 opacity-90">
        {gl && !reduce && inView && <Suspense fallback={null}><ContactScene active={inView} mobile={mobile} /></Suspense>}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#0A0A0C_75%)]" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Eyebrow>Contact</Eyebrow>
        <h2 className="font-display text-[clamp(2.8rem,8.4vw,9rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
          Let's work<br /><span className="text-amber">together</span>
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-3xl p-7 md:col-span-2">
            <p className="text-sm text-bone/50">Looking for a creative designer?</p>
            <a href={`mailto:${EMAIL}`} className="mt-3 block break-all font-display text-2xl font-bold transition-colors hover:text-amber md:text-4xl" data-cursor="Email">{EMAIL}</a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic onClick={copy}>{copied ? 'Copied!' : 'Copy email'}</Magnetic>
              <Magnetic href={`tel:${PHONE.replace(/-/g, '')}`} variant="ghost">{PHONE}</Magnetic>
            </div>
          </div>
          <div className="glass flex flex-col justify-between rounded-3xl p-7">
            <p className="text-sm text-bone/50">Find me online</p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener" className="group flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm transition-colors hover:bg-amber hover:text-ink">
                  {s.label}<span className="transition-transform group-hover:rotate-45">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-24 overflow-hidden" aria-hidden>
        <motion.div style={{ y: nameY }} className="whitespace-nowrap text-center font-display text-[9.2vw] font-extrabold uppercase leading-[0.85] tracking-[-0.04em] text-bone">
          Amal Chandran
        </motion.div>
      </div>
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-6 text-xs uppercase tracking-[0.18em] text-bone/45 md:flex-row md:px-10">
        <span>© 2026 Amal Chandran</span>
        <span>Designed & built in Kerala</span>
        <a href="#top" className="transition-colors hover:text-amber">Back to top ↑</a>
      </div>
    </footer>
  )
}
