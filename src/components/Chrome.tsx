import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useMedia } from '../hooks'

const ease = [0.16, 1, 0.3, 1] as const
const links = [['About', '#about'], ['Services', '#services'], ['Work', '#work'], ['Pricing', '#pricing'], ['Contact', '#contact']]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 500 && !open)
    setSolid(y > 40)
  })
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])

  return (
    <>
      <motion.header animate={{ y: hidden ? -100 : 0 }} transition={{ duration: 0.5, ease }} className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav aria-label="Main" className={`flex w-full max-w-5xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${solid || open ? 'glass shadow-2xl shadow-black/40' : ''}`}>
          <a href="#top" className="font-display text-lg font-bold tracking-tight" aria-label="Amal Chandran, home">amal<span className="text-amber">.</span></a>
          <ul className="hidden items-center gap-7 text-[13px] font-medium text-bone/70 md:flex">
            {links.map(([l, h]) => (
              <li key={h}><a href={h} className="relative py-1 transition-colors hover:text-bone after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-right after:scale-x-0 after:bg-amber after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100">{l}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden rounded-full bg-amber px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:bg-bone sm:inline-block">Let's talk ↗</a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="relative grid h-11 w-11 place-items-center rounded-full bg-white/5 md:hidden">
              <span className={`absolute h-0.5 w-4 bg-bone transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-0.5 w-4 bg-bone transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'circle(0% at 90% 5%)' }} animate={{ clipPath: 'circle(150% at 90% 5%)' }} exit={{ clipPath: 'circle(0% at 90% 5%)' }} transition={{ duration: 0.8, ease }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-amber px-8 text-ink md:hidden">
            {links.map(([l, h], i) => (
              <motion.a key={h} href={h} onClick={() => setOpen(false)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.06, ease, duration: 0.8 }}
                className="font-display text-5xl font-extrabold leading-[1.15] tracking-tight">{l}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Cursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [big, setBig] = useState(false)
  useEffect(() => {
    if (!fine) return
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0
    const move = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]')
      setBig(!!t); setLabel(t?.dataset.cursor && t.dataset.cursor !== 'hover' ? t.dataset.cursor : '')
      if (dot.current) dot.current.style.opacity = '1'
    }
    const loop = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16
      if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move); loop()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [fine])
  if (!fine) return null
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[70] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-amber opacity-0" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[70]">
        <div className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-amber/60 transition-all duration-300 ${label ? 'h-24 w-24 border-0 bg-amber' : big ? 'h-14 w-14 bg-amber/10' : 'h-9 w-9'}`}>
          <span className={`text-xs font-bold text-ink transition-opacity ${label ? 'opacity-100' : 'opacity-0'}`}>{label}</span>
        </div>
      </div>
    </>
  )
}

export function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setGone(true); onDone(); return }
    // time-based so a busy main thread (shader compile) can't stall it
    const start = performance.now(), dur = 1700
    let raf = 0, finished = false
    const step = () => {
      const k = Math.min(1, (performance.now() - start) / dur)
      setN(Math.round((1 - Math.pow(1 - k, 3)) * 100))
      if (k < 1) raf = requestAnimationFrame(step)
      else if (!finished) { finished = true; setTimeout(() => { setGone(true); onDone() }, 200) }
    }
    raf = requestAnimationFrame(step)
    const safety = setTimeout(() => { setN(100); setGone(true); onDone() }, dur + 1500)
    return () => { cancelAnimationFrame(raf); clearTimeout(safety) }
  }, [onDone])
  return (
    <AnimatePresence>
      {!gone && (
        <motion.div aria-hidden exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 1, ease }} className="fixed inset-0 z-[80] flex flex-col justify-between bg-amber p-6 text-ink md:p-10">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-[0.25em]"><span>Amal Chandran</span><span>Portfolio ©2026</span></div>
          <div className="flex items-end justify-between">
            <span className="max-w-xs font-display text-xl font-bold leading-tight md:text-2xl">Designing digital experiences that make a difference.</span>
            <span className="font-display text-[26vw] font-extrabold leading-[0.75] tracking-tighter md:text-[16vw]">{n}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
