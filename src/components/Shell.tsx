import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useClock, useMedia } from '../hooks'
import { EMAIL, PHONE, socials } from '../data'

const ease = [0.22, 1, 0.36, 1] as const
const links = [['Intro', '#intro'], ['What I make', '#make'], ['Work', '#work'], ['Toolbox', '#toolbox'], ['Menu & prices', '#prices'], ['Journal', '#journal'], ['Say hi', '#hi']]

/** Plain top line (no pill, no glass) + a corner "Menu" that opens a full-screen sheet. */
export function TopBar() {
  const [open, setOpen] = useState(false)
  const time = useClock()
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-start justify-between px-5 pt-5 mix-blend-difference text-paper md:px-8">
        <a href="#top" className="text-sm font-medium leading-tight" aria-label="Amal Chandran, home">
          Amal Chandran<br /><span className="opacity-60">Designer, Kerala</span>
        </a>
        <span className="hidden text-sm leading-tight md:block">Local time<br /><span className="opacity-60">{time} IST</span></span>
        <span className="hidden text-sm leading-tight lg:block">Status<br /><span className="opacity-60">Open for freelance</span></span>
        <button onClick={() => setOpen(true)} aria-expanded={open} className="group flex items-center gap-2 text-sm font-medium" data-cursor="Open">
          <span className="relative h-3 w-6"><span className="absolute left-0 top-0 h-px w-6 bg-current transition-all group-hover:w-4" /><span className="absolute bottom-0 left-0 h-px w-4 bg-current transition-all group-hover:w-6" /></span>
          Menu
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Site menu"
            initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.9, ease }}
            className="fixed inset-0 z-[60] grid grid-rows-[auto_1fr_auto] bg-sun px-5 py-5 text-coal md:px-8">
            <div className="flex justify-between text-sm font-medium">
              <span>Amal Chandran — index</span>
              <button onClick={() => setOpen(false)} className="underline-draw" autoFocus>Close ✕</button>
            </div>
            <nav aria-label="Main" className="grid content-center gap-x-10 md:grid-cols-2">
              {links.map(([l, h], i) => (
                <motion.a key={h} href={h} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05, duration: 0.8, ease }}
                  className="group flex items-baseline gap-4 border-b border-coal/20 py-2 md:py-3">
                  <span className="serif-i text-[clamp(2.4rem,6vw,5.2rem)] leading-none transition-transform duration-500 group-hover:translate-x-3">{l}</span>
                  <span className="ml-auto text-xl opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </motion.a>
              ))}
            </nav>
            <div className="flex flex-wrap justify-between gap-4 text-sm">
              <a href={`mailto:${EMAIL}`} className="underline-draw">{EMAIL}</a>
              <span>{PHONE}</span>
              <span className="flex gap-4">{socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener" className="underline-draw">{s.label}</a>)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** A small "sticker" cursor that shows a word over interactive things. */
export function StickerCursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const el = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  useEffect(() => {
    if (!fine) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]')
      setLabel(t?.dataset.cursor ?? '')
      if (el.current) el.current.style.opacity = '1'
    }
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; if (el.current) el.current.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop) }
    addEventListener('pointermove', move); loop()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [fine])
  if (!fine) return null
  return (
    <div ref={el} className="pointer-events-none fixed left-0 top-0 z-[70] opacity-0" aria-hidden>
      <div className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-tomato text-paper transition-all duration-300 ease-out-quint ${label ? 'h-auto w-auto -rotate-6 px-4 py-2 text-xs font-semibold' : 'h-3 w-3'}`}>
        {label}
      </div>
    </div>
  )
}
