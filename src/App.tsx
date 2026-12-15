import { useEffect } from 'react'
import Lenis from 'lenis'
import { TopBar, StickerCursor } from './components/Shell'
import Hero from './components/Hero'
import { Intro, Make, Work, Toolbox, Notes, Prices, Journal, SayHi } from './components/Pages'
import { scrollVelocity } from './scroll'

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, anchors: true })
    lenis.on('scroll', (l: Lenis) => { scrollVelocity.current += l.velocity })
    let raf = 0
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])

  return (
    <>
      <a href="#intro" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-tomato focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
      <StickerCursor />
      <TopBar />
      <main>
        <Hero />
        <Intro />
        <Make />
        <Work />
        <Toolbox />
        <Notes />
        <Prices />
        <Journal />
      </main>
      <SayHi />
    </>
  )
}
