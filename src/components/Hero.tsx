import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useInView, useMedia, hasWebGL } from '../hooks'
import { scrollVelocity } from '../scroll'

const RingScene = lazy(() => import('../three/RingScene'))
const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const [ref, inView] = useInView<HTMLElement>('100px')
  const mobile = useMedia('(max-width: 767px)')
  const reduce = useMedia('(prefers-reduced-motion: reduce)')
  const [gl, setGl] = useState<boolean | null>(null)
  useEffect(() => setGl(hasWebGL()), [])

  const { scrollY } = useScroll()
  const nameY = useTransform(scrollY, [0, 700], [0, 140])
  const sceneScale = useTransform(scrollY, [0, 700], [1, 0.86])

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-paper">
      {/* sun disc */}
      <motion.div aria-hidden initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease, delay: 0.2 }}
        className="absolute left-1/2 top-[54%] h-[58vmin] w-[58vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun" />

      {/* name — serif, centred, behind the scene */}
      <motion.h1 style={{ y: nameY }} aria-label="Amal Chandran"
        className="serif-i pointer-events-none absolute inset-x-0 top-[10%] z-0 text-center text-[26vw] leading-[0.8] text-coal md:top-[9%] md:text-[13.5vw]">
        {['Amal', 'Chandran'].map((word, wi) => (
          <span key={word} aria-hidden className="block md:inline">
            {word.split('').map((c, i) => (
              <motion.span key={i} className="inline-block" initial={{ y: '60%', opacity: 0, rotate: 8 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease, delay: 0.15 + (wi * 4 + i) * 0.035 }}>
                {c}
              </motion.span>
            ))}
            {wi === 0 && <span className="hidden md:inline">{'\u00A0'}</span>}
          </span>
        ))}
      </motion.h1>

      {/* 3D ring with the portrait inside it */}
      <motion.div style={{ scale: sceneScale }} className="absolute inset-0 z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.5 }}>
        {gl && !reduce ? (
          <Suspense fallback={null}><RingScene active={inView} mobile={mobile} velocity={scrollVelocity} /></Suspense>
        ) : gl !== null ? (
          <img src="/img/amal.png" alt="" className="absolute bottom-0 left-1/2 w-[min(70vw,24rem)] -translate-x-1/2" />
        ) : null}
      </motion.div>
      <span className="sr-only">Portrait of Amal Chandran surrounded by a rotating ring of his project images.</span>

      {/* bottom line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 grid grid-cols-2 items-end gap-4 px-5 pb-5 md:grid-cols-3 md:px-8 md:pb-7">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1 }}
          className="pointer-events-auto col-span-2 max-w-sm rounded-2xl bg-paper/85 p-4 text-[15px] leading-snug backdrop-blur md:col-span-1 md:bg-transparent md:p-0 md:backdrop-blur-0">
          UI/UX designer & developer from <span className="serif-i text-lg">Kerala</span>, making digital products that feel friendly, clear and a little bit playful.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="hidden text-center text-xs uppercase tracking-[0.2em] text-coal/60 md:block">
          ← drag the ring →
        </motion.p>
        <motion.a href="#hi" initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: -8 }} transition={{ duration: 1, ease, delay: 1.1 }}
          data-cursor="Hello!"
          className="pointer-events-auto absolute bottom-24 right-5 grid h-24 w-24 place-items-center rounded-full bg-tomato text-center text-sm font-semibold leading-tight text-paper shadow-[0_10px_0_#1A1714] transition-transform hover:rotate-0 hover:scale-105 md:static md:ml-auto md:h-32 md:w-32 md:text-base">
          Say hi<br />to Amal
        </motion.a>
      </div>
    </section>
  )
}
