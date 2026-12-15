import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Nav, Cursor, Loader } from './components/Chrome'
import Hero from './components/Hero'
import { About, Blog, Marquee, Pricing, Process, Services, Testimonials, Work } from './components/Sections'
import Contact from './components/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -20 } })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    if (!ready) lenis.stop(); else lenis.start()
    const refresh = () => ScrollTrigger.refresh()
    addEventListener('load', refresh)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); removeEventListener('load', refresh) }
  }, [ready])

  return (
    <div className="grain">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Loader onDone={done} />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Process />
        <Testimonials />
        <Blog />
        <Pricing />
      </main>
      <Contact />
    </div>
  )
}
