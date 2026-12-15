import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useInView, useMedia, hasWebGL, useClock } from '../hooks'
import { Magnetic } from './ui'

const HeroScene = lazy(() => import('../three/HeroScene'))
const ease = [0.16, 1, 0.3, 1] as const

export default function Hero({ ready }: { ready: boolean }) {
  const [ref, inView] = useInView<HTMLElement>('100px')
  const mobile = useMedia('(max-width: 767px)')
  const reduce = useMedia('(prefers-reduced-motion: reduce)')
  const [gl, setGl] = useState(false)
  useEffect(() => setGl(hasWebGL()), [])
  const time = useClock()

  const { scrollY } = useScroll()
  const yText = useTransform(scrollY, [0, 800], [0, 160])
  const yPhoto = useTransform(scrollY, [0, 800], [0, -60])
  const fade = useTransform(scrollY, [0, 600], [1, 0])

  const show = (d = 0) => ({ initial: { opacity: 0, y: 40 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.2, ease, delay: d } })

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      {/* ambient light */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-[38%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/25 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[50vmin] w-[50vmin] rounded-full bg-lilac/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      </div>

      {/* giant name behind the 3D form */}
      <motion.div aria-hidden style={{ y: yText }} className="pointer-events-none absolute inset-x-0 top-[13%] z-0 select-none text-center font-display font-extrabold uppercase leading-[0.8] tracking-[-0.04em]">
        <motion.div initial={{ y: '40%', opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 1.6, ease, delay: 0.1 }} className="text-[19.5vw] text-bone/95 md:text-[17vw]">
          Amal
        </motion.div>
        <motion.div initial={{ y: '40%', opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 1.6, ease, delay: 0.25 }} className="text-stroke mt-[2vw] text-[9.6vw] md:text-[8.6vw]">
          Chandran
        </motion.div>
      </motion.div>

      {/* WebGL */}
      <motion.div className="absolute inset-0 z-10" initial={{ opacity: 0, scale: 0.85 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.8, ease, delay: 0.3 }}>
        {gl && !reduce ? (
          <Suspense fallback={null}><HeroScene active={inView} mobile={mobile} /></Suspense>
        ) : (
          <div className="absolute left-1/2 top-[45%] h-[46vmin] w-[46vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFD58A,#FFB53D_45%,#FF6A1A)] shadow-[0_0_120px_rgba(255,181,61,.45)]" />
        )}
      </motion.div>

      {/* portrait */}
      <motion.div style={{ y: yPhoto }} className="pointer-events-none absolute bottom-0 left-1/2 z-20 w-[min(78vw,30rem)] -translate-x-1/2 md:w-[min(32vw,34rem)]">
        <motion.img
          src="/img/amal.png" alt="Amal Chandran, UI/UX designer, standing with hands in pockets" width={370} height={520} fetchPriority="high"
          initial={{ y: '25%', opacity: 0 }} animate={ready ? { y: 0, opacity: 1 } : {}} transition={{ duration: 1.5, ease, delay: 0.55 }}
          className="w-full [filter:drop-shadow(0_-10px_60px_rgba(255,181,61,.25))] [mask-image:linear-gradient(#000_70%,transparent)]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-[34%] bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      {/* copy + actions */}
      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1600px] flex-col gap-6 px-5 pb-7 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
        <div className="max-w-md">
          <motion.h1 {...show(0.8)} className="font-display text-2xl font-bold leading-tight md:text-3xl">
            UI/UX Designer <span className="text-amber">&</span> Developer
          </motion.h1>
          <motion.p {...show(0.9)} className="mt-2 text-sm leading-relaxed text-bone/65 md:text-[15px]">
            I design and build digital products that feel simple, look unmistakable and ship fast. Based in Kerala, working worldwide.
          </motion.p>
          <motion.div {...show(1)} className="mt-5 flex flex-wrap gap-3">
            <Magnetic href="#contact">Let's talk</Magnetic>
            <Magnetic href="#work" variant="ghost">See my work</Magnetic>
          </motion.div>
        </div>

        <motion.div {...show(1.1)} className="glass hidden items-center gap-6 rounded-2xl px-5 py-4 md:flex">
          <div className="flex items-center gap-3">
            <span className="animate-ping-soft h-2.5 w-2.5 rounded-full bg-mint" />
            <div className="text-xs leading-tight"><b className="block text-sm font-semibold">Open for freelance</b><span className="text-bone/55">Kerala · {time} IST</span></div>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div className="flex gap-6 font-display">
            <div><b className="block text-2xl leading-none">18</b><span className="font-sans text-[11px] text-bone/55">Projects</span></div>
            <div><b className="block text-2xl leading-none">12</b><span className="font-sans text-[11px] text-bone/55">Clients</span></div>
            <div><b className="block text-2xl leading-none">02+</b><span className="font-sans text-[11px] text-bone/55">Years</span></div>
          </div>
        </motion.div>
      </motion.div>

    </section>
  )
}
