import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Eyebrow, Magnetic, Reveal, SplitHeading } from './ui'
import { useClock, useMedia } from '../hooks'
import { clients, plans, posts, projects, quotes, services, steps, tools, EMAIL } from '../data'

gsap.registerPlugin(ScrollTrigger)
const ease = [0.16, 1, 0.3, 1] as const

/* ---------------- Marquee ---------------- */
export function Marquee() {
  const items = ['UI/UX Design', 'Web Design', 'Mobile Apps', 'Brand Identity', 'Front-end', 'Motion', 'Three.js']
  const row = [...items, ...items]
  return (
    <div className="relative z-10 -mt-px overflow-hidden border-y border-white/10 bg-ink py-6">
      <div className="animate-marquee flex w-max gap-10 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-10">
            <span className={i % 2 ? 'text-stroke' : ''}>{t}</span>
            <span className="text-amber">✺</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Tilt card (CSS 3D) ---------------- */
function Tilt({ children, className = '', max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const move = (e: MouseEvent) => {
    if (!fine || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`
    ref.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`); ref.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }
  const leave = () => { if (ref.current) ref.current.style.transform = 'perspective(900px) rotateX(0) rotateY(0)' }
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave}
      className={`relative overflow-hidden transition-transform duration-500 ease-out-expo [transform-style:preserve-3d] before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-[radial-gradient(400px_circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,.08),transparent_60%)] ${className}`}>
      {children}
    </div>
  )
}

/* ---------------- About (bento) ---------------- */
export function About() {
  const time = useClock()
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
      <Eyebrow>About</Eyebrow>
      <SplitHeading text="I turn complex ideas into products people enjoy using." accent={['enjoy']} className="max-w-5xl font-display text-[clamp(2.2rem,5.4vw,5rem)] font-bold leading-[0.98] tracking-tight" />

      <div className="mt-16 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-2 md:row-span-2">
          <Tilt className="h-full min-h-[420px] rounded-3xl bg-amber">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#FFD58A,transparent_60%)]" />
            <img src="/img/amal.png" alt="Amal Chandran" loading="lazy" className="absolute bottom-0 left-1/2 w-[82%] -translate-x-1/2 [transform:translateZ(40px)]" />
            <div className="absolute left-5 top-5 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-bone">Amal Chandran S</div>
            <div className="absolute bottom-5 right-5 grid h-24 w-24 place-items-center rounded-full bg-ink text-center font-display text-bone">
              <span><b className="block text-3xl leading-none">02+</b><span className="text-[10px] uppercase tracking-widest text-bone/60">Years</span></span>
            </div>
          </Tilt>
        </Reveal>

        <Reveal delay={0.05} className="md:col-span-4">
          <Tilt className="glass flex h-full flex-col justify-between rounded-3xl p-7 md:p-9" max={4}>
            <p className="max-w-2xl text-lg leading-relaxed text-bone/80 md:text-xl">
              I'm an independent designer and developer in Kerala. I work with ambitious teams to make digital products <span className="text-bone">easier to use, more expressive, and ready to ship</span> — from first sketch to final build.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic href="#contact" variant="bone">Download resume</Magnetic>
              <Magnetic href={`mailto:${EMAIL}`} variant="ghost">{EMAIL}</Magnetic>
            </div>
          </Tilt>
        </Reveal>

        {[['18', 'Projects completed'], ['12', 'Happy clients']].map(([n, l], i) => (
          <Reveal key={l} delay={0.1 + i * 0.05} className="md:col-span-1">
            <Tilt className="flex h-full flex-col justify-between rounded-3xl bg-ink-2 p-6 ring-1 ring-white/5">
              <span className="text-xs text-bone/50">{l}</span>
              <b className="font-display text-6xl font-extrabold leading-none tracking-tighter">{n}<span className="text-amber">+</span></b>
            </Tilt>
          </Reveal>
        ))}

        <Reveal delay={0.2} className="md:col-span-2">
          <Tilt className="relative h-full rounded-3xl bg-ink-2 p-6 ring-1 ring-white/5">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-dashed border-amber/40 animate-spin-slow" />
            <span className="text-xs text-bone/50">Based in</span>
            <p className="mt-2 font-display text-3xl font-bold">Kerala, India</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-bone/70"><span className="animate-ping-soft h-2 w-2 rounded-full bg-mint" /> {time} IST · Open for freelance</p>
            <p className="mt-1 text-sm text-bone/50">English, Malayalam</p>
          </Tilt>
        </Reveal>

        <Reveal delay={0.25} className="md:col-span-6">
          <div className="flex flex-wrap items-center gap-2 rounded-3xl bg-ink-2 p-6 ring-1 ring-white/5">
            <span className="mr-3 text-xs text-bone/50">Toolkit</span>
            {tools.map((t) => (
              <span key={t} className="rounded-full border border-white/10 px-4 py-2 text-sm text-bone/80 transition-colors duration-300 hover:border-amber hover:bg-amber hover:text-ink">{t}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Services (hover list) ---------------- */
export function Services() {
  const [active, setActive] = useState<number | null>(null)
  return (
    <section id="services" className="relative bg-bone py-28 text-ink md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow className="!text-ink/50">Services</Eyebrow>
            <SplitHeading text="My specialties" className="font-display text-[clamp(2.4rem,6vw,5.6rem)] font-extrabold uppercase leading-[0.9] tracking-tight" />
          </div>
          <p className="max-w-sm text-ink/60">From the first sketch to the final build, I help teams turn complex ideas into products people enjoy using.</p>
        </div>
        <ul onMouseLeave={() => setActive(null)}>
          {services.map((s, i) => (
            <li key={s.n} onMouseEnter={() => setActive(i)} className="group relative border-t border-ink/15 last:border-b">
              <a href="#contact" className="relative z-10 grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[5rem_1.2fr_1fr_auto] md:py-8" data-cursor="Hire">
                <span className="font-display text-sm text-ink/40">{s.n}</span>
                <span className="font-display text-3xl font-bold tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-4 md:text-[2.6rem]">{s.title}</span>
                <span className="hidden text-sm text-ink/60 md:block">{s.body}</span>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 text-lg transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-amber">↗</span>
              </a>
              <AnimatePresence>
                {active === i && (
                  <motion.div layoutId="svc-bg" className="absolute inset-0 z-0 bg-amber" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} />
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Work (pinned horizontal scroll) ---------------- */
export function Work() {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const desktop = useMedia('(min-width: 900px)')
  const reduce = useMedia('(prefers-reduced-motion: reduce)')
  useLayoutEffect(() => {
    if (!desktop || reduce || !wrap.current || !track.current) return
    const ctx = gsap.context(() => {
      const dist = () => track.current!.scrollWidth - innerWidth
      gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: wrap.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
      })
      gsap.utils.toArray<HTMLElement>('.work-img').forEach((img) => {
        gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top top', end: () => '+=' + dist(), scrub: true } })
      })
    }, wrap)
    return () => ctx.revert()
  }, [desktop, reduce])

  return (
    <section id="work" ref={wrap} className="relative overflow-hidden py-24 md:flex md:h-screen md:items-center md:py-0">
      <div ref={track} className="flex flex-col gap-8 px-5 md:w-max md:flex-row md:items-center md:gap-10 md:px-10">
        <div className="md:w-[34vw] md:shrink-0">
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="font-display text-[clamp(2.1rem,5.2vw,5.6rem)] font-extrabold uppercase leading-[0.88] tracking-tight">Recent<br /><span className="text-stroke-amber">projects</span></h2>
          <p className="mt-6 max-w-sm text-bone/60">A few things I've designed and built lately. Scroll to explore →</p>
        </div>
        {projects.map((p, i) => (
          <a key={p.title} href="#contact" data-cursor="View" className="group block md:w-[56vw] md:max-w-[880px] md:shrink-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink-2">
              <img src={p.img} alt={`${p.title} — ${p.cat}`} loading="lazy" className="work-img h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">0{i + 1} / 0{projects.length}</span>
              <p className="absolute bottom-5 left-5 right-5 translate-y-4 text-sm text-bone opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{p.body}</p>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-bone/50">{p.cat} · {p.year}</span>
                <h3 className="mt-1 font-display text-3xl font-bold md:text-4xl">{p.title}</h3>
              </div>
              <span className="grid h-14 w-14 place-items-center rounded-full border border-white/15 text-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-amber group-hover:bg-amber group-hover:text-ink">↗</span>
            </div>
          </a>
        ))}
        <a href="#contact" data-cursor="Talk" className="group grid aspect-[16/10] place-items-center rounded-3xl border border-dashed border-white/20 p-10 text-center transition-colors hover:border-amber md:w-[40vw] md:shrink-0">
          <div>
            <span className="font-display text-sm uppercase tracking-[0.25em] text-bone/50">Next up</span>
            <p className="mt-3 font-display text-4xl font-extrabold leading-none md:text-6xl">Your project<span className="text-amber">?</span></p>
            <p className="mt-4 text-bone/60 transition-colors group-hover:text-amber">Let's make it the next case study ↗</p>
          </div>
        </a>
      </div>
    </section>
  )
}

/* ---------------- Process ---------------- */
export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const w = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
      <Eyebrow>Process</Eyebrow>
      <SplitHeading text="How we'll work together" accent={['together']} className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-none tracking-tight" />
      <div ref={ref} className="relative mt-16">
        <div className="absolute left-0 right-0 top-0 h-px bg-white/10" />
        <motion.div style={{ width: w }} className="absolute left-0 top-0 h-px bg-amber" />
        <ol className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <li className="group list-none">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 font-display text-sm transition-colors group-hover:border-amber group-hover:bg-amber group-hover:text-ink">{s.n}</span>
                <h3 className="mt-6 font-display text-2xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((v) => (v + d + quotes.length) % quotes.length)
  const q = quotes[i]
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink-2 py-28 md:py-36">
      <div aria-hidden className="absolute -right-20 top-10 font-display text-[40vw] leading-none text-white/[0.03]">“</div>
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Eyebrow>Client feedback</Eyebrow>
        <div className="min-h-[16rem] md:min-h-[13rem]">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.7, ease }}>
              <blockquote className="max-w-5xl font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-semibold leading-[1.15] tracking-tight">“{q.q}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-amber font-display font-bold text-ink">{q.who[0]}</span>
                <span><b className="block">{q.who}</b><span className="text-sm text-bone/50">{q.role}</span></span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-amber hover:bg-amber hover:text-ink">←</button>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-colors hover:border-amber hover:bg-amber hover:text-ink">→</button>
            <span className="ml-2 font-display text-sm text-bone/60">{String(i + 1).padStart(2, '0')} / {String(quotes.length).padStart(2, '0')}</span>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-3 font-display text-xl font-semibold text-bone/30">
            {clients.map((c) => <span key={c} className="transition-colors hover:text-bone">{c}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Blog ---------------- */
export function Blog() {
  return (
    <section id="blog" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div><Eyebrow>Journal</Eyebrow><SplitHeading text="Notes & thinking" className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-none tracking-tight" /></div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.06}>
            <a href="#blog" data-cursor="Read" className="group block">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl"><img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-1" /></div>
              <div className="mt-4 flex justify-between text-[11px] font-semibold uppercase tracking-[0.15em]"><span className="text-amber">{p.tag}</span><span className="text-bone/40">{p.date}</span></div>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug transition-colors group-hover:text-amber">{p.t}</h3>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Pricing ---------------- */
export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-[1400px] px-5 pb-28 md:px-10 md:pb-40">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><Eyebrow>Pricing</Eyebrow><SplitHeading text="Stay chill and pick your plan" accent={['chill']} className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-none tracking-tight" /></div>
        <Magnetic href="#contact" variant="ghost">Custom project</Magnetic>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <Tilt max={5} className={`flex h-full flex-col rounded-3xl p-8 ${p.hot ? 'bg-amber text-ink' : 'bg-ink-2 ring-1 ring-white/5'}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                {p.hot && <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber">Most popular</span>}
              </div>
              <p className="mt-6 font-display text-6xl font-extrabold tracking-tighter">${p.price}</p>
              <p className={`mt-1 text-xs uppercase tracking-[0.18em] ${p.hot ? 'text-ink/60' : 'text-bone/45'}`}>{p.hrs}</p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.items.map((it) => <li key={it} className="flex gap-3"><span className={p.hot ? 'text-ink' : 'text-amber'}>✦</span>{it}</li>)}
              </ul>
              <a href="#contact" className={`mt-10 rounded-full py-3.5 text-center text-sm font-semibold transition-colors ${p.hot ? 'bg-ink text-bone hover:bg-ink-3' : 'bg-white/5 hover:bg-amber hover:text-ink'}`}>Choose {p.name}</a>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
