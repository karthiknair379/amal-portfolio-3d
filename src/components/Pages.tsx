import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { useInView, useMedia, hasWebGL } from '../hooks'
import { EMAIL, PHONE, plans, posts, projects, quotes, services, socials, tools } from '../data'

const DotsScene = lazy(() => import('../three/DotsScene'))
const ease = [0.22, 1, 0.36, 1] as const

/** Small handwritten-style label: serif italic, no numbers. */
function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`serif-i mb-4 text-2xl text-tomato ${className}`}>{children}</p>
}

/* ============ Intro: editorial statement with inline image chips ============ */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = 'Hi, I\'m Amal [face] — an independent designer and developer in Kerala [sun]. I help ambitious teams turn complex ideas [work] into products people genuinely enjoy using.'.split(' ')
  return (
    <section id="intro" className="mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-44">
      <Label>a quick hello</Label>
      <div ref={ref} className="text-[clamp(1.9rem,4.6vw,4.2rem)] font-medium leading-[1.12] tracking-tight">
        {words.map((w, i) => {
          const start = i / words.length, end = start + 1 / words.length
          return <Word key={i} w={w} progress={scrollYProgress} range={[start, end]} />
        })}
      </div>
      <div className="mt-14 flex flex-wrap gap-3 text-sm">
        {['18 projects shipped', '12 happy clients', '2+ years designing', 'English & Malayalam'].map((t) => (
          <span key={t} className="rounded-full border border-coal/20 px-4 py-2">{t}</span>
        ))}
      </div>
    </section>
  )
}

function Word({ w, progress, range }: { w: string; progress: ReturnType<typeof useScroll>['scrollYProgress']; range: [number, number] }) {
  const o = useTransform(progress, range, [0.15, 1])
  const chips: Record<string, React.ReactNode> = {
    '[face]': <span className="mx-1 inline-block h-[0.9em] w-[1.6em] translate-y-[0.12em] overflow-hidden rounded-full bg-sun align-baseline"><img src="/img/amal.png" alt="" className="h-[2.4em] w-full object-cover object-top" /></span>,
    '[sun]': <span className="mx-1 inline-block h-[0.8em] w-[0.8em] translate-y-[0.06em] rounded-full bg-tomato align-baseline" />,
    '[work]': <span className="mx-1 inline-block h-[0.9em] w-[1.9em] translate-y-[0.12em] overflow-hidden rounded-full align-baseline"><img src="/img/relay.jpg" alt="" className="h-full w-full object-cover" /></span>,
  }
  const m = w.match(/^(\[\w+\])(.*)$/)
  if (m && chips[m[1]]) return <>{chips[m[1]]}{m[2] && <motion.span style={{ opacity: o }}>{m[2]}</motion.span>} </>
  const italic = ['enjoy', 'Amal', 'Kerala.'].some((k) => w.startsWith(k))
  return <motion.span style={{ opacity: o }} className={italic ? 'serif-i' : ''}>{w} </motion.span>
}

/* ============ What I make: cards that stack as you scroll ============ */
const cardColors = ['bg-sun', 'bg-sage', 'bg-sky', 'bg-tomato', 'bg-paper-2', 'bg-plum text-paper']
export function Make() {
  return (
    <section id="make" className="px-3 pb-28 md:px-6 md:pb-40">
      <div className="mx-auto max-w-6xl px-2 md:px-2">
        <Label>what I make</Label>
        <h2 className="mb-12 max-w-3xl text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-tight">Six ways I can <span className="serif-i font-normal">help you</span> ship.</h2>
      </div>
      <div className="mx-auto max-w-6xl">
        {services.map((s, i) => (
          <div key={s.title} className="sticky" style={{ top: `calc(5rem + ${i * 1.6}rem)` }}>
            <motion.article initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease }}
              className={`mb-6 grid min-h-[300px] gap-6 rounded-[2rem] p-7 shadow-[0_-12px_40px_-24px_rgba(26,23,20,.5)] md:grid-cols-[1.2fr_1fr] md:p-12 ${cardColors[i]}`}>
              <div className="flex flex-col justify-between gap-8">
                <h3 className="text-[clamp(2rem,4.4vw,3.8rem)] font-semibold leading-none tracking-tight">{s.title}</h3>
                <div className="flex flex-wrap gap-2">{s.tags.map((t) => <span key={t} className="rounded-full border border-current/30 px-3 py-1.5 text-sm">{t}</span>)}</div>
              </div>
              <div className="flex flex-col justify-between gap-6">
                <p className="serif-i text-[clamp(1.4rem,2.4vw,2rem)] leading-snug">{s.body}</p>
                <a href="#hi" className="underline-draw self-start text-sm font-semibold" data-cursor="Let's go">Start a {s.title.toLowerCase()} project →</a>
              </div>
            </motion.article>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ============ Work: full-bleed images that open from a window ============ */
function Project({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const inset = useTransform(scrollYProgress, [0, 1], [18, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [200, 28])
  const clip = useTransform([inset, radius] as any, ([v, r]: number[]) => `inset(${v}% ${v}% ${v}% ${v}% round ${r}px)`)
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.3, 1])
  return (
    <a ref={ref} href="#hi" data-cursor="Ask about it" className="group mb-24 block md:mb-36">
      <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden bg-coal md:aspect-[16/8]">
        <motion.img style={{ scale: imgScale }} src={p.img} alt={`${p.title}: ${p.cat}`} loading="lazy" className="h-full w-full object-cover" />
      </motion.div>
      <div className="mx-auto mt-6 grid max-w-6xl gap-3 px-5 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10 md:px-8">
        <h3 className="serif-i text-[clamp(2.6rem,6vw,5rem)] leading-none">{p.title}</h3>
        <p className="max-w-md text-coal/70">{p.body}</p>
        <span className="text-sm font-medium">{p.cat} · {p.year} {i === 0 ? '☀' : '◐'}</span>
      </div>
    </a>
  )
}

export function Work() {
  return (
    <section id="work" className="pb-16">
      <div className="mx-auto mb-16 max-w-6xl px-5 md:px-8">
        <Label>things I've made lately</Label>
        <h2 className="text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-tight">Selected <span className="serif-i font-normal">work</span></h2>
      </div>
      {projects.map((p, i) => <Project key={p.title} p={p} i={i} />)}
    </section>
  )
}

/* ============ Toolbox: a board of draggable stickers ============ */
const stickerColors = ['bg-sun', 'bg-sage', 'bg-sky', 'bg-tomato text-paper', 'bg-coal text-paper', 'bg-paper']
export function Toolbox() {
  const board = useRef<HTMLDivElement>(null)
  const small = useMedia('(max-width: 767px)')
  const per = small ? 3 : 4
  return (
    <section id="toolbox" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-36">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div><Label>my toolbox</Label><h2 className="text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-tight">Go on, <span className="serif-i font-normal">move things</span> around.</h2></div>
        <p className="max-w-xs text-coal/60">Every sticker is draggable. These are the tools I reach for most.</p>
      </div>
      <div ref={board} className="relative h-[460px] overflow-hidden rounded-[2rem] border-2 border-dashed border-coal/25 bg-paper-2 md:h-[520px]">
        <span className="serif-i absolute bottom-5 right-6 text-xl text-coal/40">Amal's desk</span>
        {tools.map((t, i) => {
          const col = i % per, row = Math.floor(i / per)
          return (
            <motion.button type="button" key={t} drag dragConstraints={board} dragElastic={0.2} dragMomentum
              whileDrag={{ scale: 1.12, rotate: 0, zIndex: 20 }} whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04, type: 'spring', stiffness: 260, damping: 18 }}
              style={small
                ? { left: `${4 + col * 32}%`, top: `${6 + row * 21}%`, rotate: ((i * 37) % 24) - 12 }
                : { left: `${8 + col * 22 + (row % 2) * 6}%`, top: `${10 + row * 28}%`, rotate: ((i * 37) % 24) - 12 }}
              data-cursor="Drag me"
              className={`absolute cursor-grab touch-none select-none rounded-2xl border-2 border-coal px-3 py-2 text-sm font-semibold md:px-5 md:py-3 shadow-[4px_4px_0_#1A1714] active:cursor-grabbing md:text-lg ${stickerColors[i % stickerColors.length]}`}>
              {t}
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}

/* ============ Notes: a stack of testimonial notes ============ */
export function Notes() {
  const [order, setOrder] = useState(quotes.map((_, i) => i))
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const tints = ['bg-sun', 'bg-sage', 'bg-sky']
  return (
    <section className="overflow-hidden bg-coal py-28 text-paper md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 md:grid-cols-2 md:px-8">
        <div>
          <Label className="!text-sun">kind words</Label>
          <h2 className="text-[clamp(2.4rem,5.6vw,5rem)] font-semibold leading-[0.95] tracking-tight">Notes from <span className="serif-i font-normal">people I've worked with</span></h2>
          <button onClick={next} className="mt-10 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-coal transition-transform hover:-rotate-3" data-cursor="Shuffle">Next note ↻</button>
        </div>
        <div className="relative h-[360px] md:h-[400px]">
          {order.map((qi, pos) => {
            const q = quotes[qi]
            return (
              <motion.figure key={qi} layout onClick={pos === 0 ? next : undefined}
                animate={{ rotate: pos === 0 ? -2 : pos === 1 ? 4 : -7, x: pos * 14, y: pos * 12, scale: 1 - pos * 0.04, zIndex: quotes.length - pos }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                className={`absolute inset-x-0 top-0 mx-auto flex h-[320px] max-w-md cursor-pointer flex-col justify-between rounded-md p-8 text-coal shadow-2xl md:h-[350px] ${tints[qi % tints.length]}`}
                data-cursor={pos === 0 ? 'Next' : undefined}>
                <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-paper/70" />
                <blockquote className="serif-i text-[1.6rem] leading-snug md:text-[1.85rem]">“{q.q}”</blockquote>
                <figcaption className="text-sm"><b>{q.who}</b> — {q.role}</figcaption>
              </motion.figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ============ Prices: café-style menu ============ */
export function Prices() {
  return (
    <section id="prices" className="mx-auto max-w-4xl px-5 py-28 md:px-8 md:py-40">
      <div className="rounded-[2rem] border-2 border-coal bg-paper p-7 shadow-[10px_10px_0_#1A1714] md:p-14">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em]">The design menu</p>
          <h2 className="serif-i mt-3 text-[clamp(2.6rem,6vw,4.6rem)] leading-none">Stay chill & pick a plan</h2>
          <p className="mt-3 text-sm text-coal/60">Served fresh from Kerala · prices in USD</p>
        </div>
        <div className="mt-12 space-y-10">
          {plans.map((p) => (
            <div key={p.name}>
              <div className="flex items-baseline gap-3">
                <h3 className="text-2xl font-semibold md:text-3xl">{p.name}{p.hot && <span className="ml-3 rounded-full bg-tomato px-2.5 py-1 align-middle text-[11px] font-semibold uppercase tracking-wider text-paper">Chef's pick</span>}</h3>
                <span className="dotted-leader h-4 flex-1" aria-hidden />
                <span className="serif-i text-3xl md:text-4xl">${p.price}</span>
              </div>
              <p className="mt-2 text-sm text-coal/70">{p.items.join(' · ')} — <i>{p.hrs.toLowerCase()}</i></p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <a href="#hi" className="rounded-full bg-coal px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-tomato" data-cursor="Order">Order a plan →</a>
          <span className="text-sm text-coal/60">Something off-menu? <a href="#hi" className="underline-draw font-medium text-coal">Ask for a custom project</a></span>
        </div>
      </div>
    </section>
  )
}

/* ============ Journal: list with an image that follows the cursor ============ */
export function Journal() {
  const [hover, setHover] = useState<number | null>(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 22 }), sy = useSpring(y, { stiffness: 200, damping: 22 })
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  return (
    <section id="journal" className="mx-auto max-w-6xl px-5 pb-28 md:px-8 md:pb-40" onMouseMove={(e) => { x.set(e.clientX); y.set(e.clientY) }}>
      <Label>from the journal</Label>
      <h2 className="mb-10 text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-tight">Things I've <span className="serif-i font-normal">been writing</span></h2>
      <ul onMouseLeave={() => setHover(null)} className="border-t-2 border-coal">
        {posts.map((p, i) => (
          <li key={p.t} onMouseEnter={() => setHover(i)} className="border-b border-coal/20">
            <a href="#journal" className="group flex flex-col gap-1 py-6 md:flex-row md:items-baseline md:gap-8" data-cursor="Read">
              <span className="w-32 shrink-0 text-sm text-coal/50">{p.date}</span>
              <span className="text-[clamp(1.5rem,3.2vw,2.6rem)] font-medium leading-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-tomato">{p.t}</span>
              <span className="serif-i ml-auto text-xl text-coal/60">{p.tag}</span>
              {!fine && <img src={p.img} alt="" loading="lazy" className="mt-3 aspect-[16/9] w-full rounded-xl object-cover" />}
            </a>
          </li>
        ))}
      </ul>
      {fine && (
        <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-40 -ml-[140px] -mt-[100px]" aria-hidden>
          <AnimatePresence>
            {hover !== null && (
              <motion.img key={hover} src={posts[hover].img} alt="" initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: -4 }} exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.35, ease }} className="h-[200px] w-[280px] rounded-xl object-cover shadow-2xl" />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  )
}

/* ============ Say hi: dot-wave 3D field + contact ============ */
export function SayHi() {
  const [ref, inView] = useInView<HTMLElement>('200px')
  const mobile = useMedia('(max-width: 767px)')
  const reduce = useMedia('(prefers-reduced-motion: reduce)')
  const [gl, setGl] = useState(false)
  const [copied, setCopied] = useState(false)
  useEffect(() => setGl(hasWebGL()), [])
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* noop */ } }

  return (
    <footer ref={ref} id="hi" className="relative overflow-hidden bg-sun">
      <div className="absolute inset-0">
        {gl && !reduce && inView && <Suspense fallback={null}><DotsScene active={inView} mobile={mobile} /></Suspense>}
      </div>
      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-between px-5 pb-6 pt-28 md:px-8">
        <div>
          <p className="serif-i text-2xl">got a project in mind?</p>
          <h2 className="mt-2 text-[clamp(4rem,15vw,13rem)] font-semibold leading-[0.85] tracking-[-0.04em]">Say <span className="serif-i font-normal">hi</span><span className="text-tomato">.</span></h2>
        </div>
        <div className="grid gap-8 md:grid-cols-[1.7fr_1fr] md:items-end">
          <div className="rounded-[1.5rem] bg-paper/90 p-6 backdrop-blur md:p-8">
            <a href={`mailto:${EMAIL}`} className="block text-[clamp(1.05rem,5.2vw,2.2rem)] font-semibold leading-tight hover:text-tomato md:text-[clamp(1.4rem,2.6vw,2.2rem)] md:whitespace-nowrap" data-cursor="Write">{EMAIL}</a>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
              <button onClick={copy} className="rounded-full bg-coal px-5 py-2.5 font-semibold text-paper transition-colors hover:bg-tomato">{copied ? 'Copied ✓' : 'Copy email'}</button>
              <a href={`tel:${PHONE.replace(/-/g, '')}`} className="rounded-full border-2 border-coal px-5 py-2 font-semibold">{PHONE}</a>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2 md:justify-end">
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener" className="block rounded-full border-2 border-coal bg-paper px-4 py-2 text-sm font-semibold shadow-[3px_3px_0_#1A1714] transition-transform hover:-translate-y-0.5">{s.label} ↗</a></li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-2 border-t-2 border-coal pt-4 text-sm">
          <span>© 2026 Amal Chandran</span>
          <span className="serif-i text-base">made with care in Kerala</span>
          <a href="#top" className="underline-draw">Back up ↑</a>
        </div>
      </div>
    </footer>
  )
}
