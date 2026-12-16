import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'
import { BeforeAfter } from './cs/BeforeAfter'
import { Flow } from './cs/Flow'
import { Logo, Phone, SCREENS, Screen, type Mode } from './cs/screens'
import { THEMES } from './cs/themes'
import type { ThemeId } from './cs/types'
import { loadJSON, saveJSON } from './storage'

const APP = 'https://elhaithemsaidberarma.github.io/link-in-bio/'
const REPO = 'https://github.com/ElhaithemSaidBerarma/link-in-bio'

const NAV = [
  ['problem', 'Problem'],
  ['personas', 'Personas'],
  ['flow', 'User flow'],
  ['screens', 'Wireframes → UI'],
  ['tokens', 'Design tokens'],
  ['iteration', 'Before / after'],
  ['results', 'Results'],
] as const

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  document.getElementById(id)?.focus({ preventScroll: true })
}

function Section({ id, n, title, lead, children }: { id: string; n: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="scroll-mt-20 border-t border-line py-16 outline-none md:py-24">
      <m.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <p className="font-mono text-xs tracking-widest text-primary uppercase">{n}</p>
        <h2 id={`${id}-h`} className="mt-2 max-w-3xl font-serif text-4xl leading-[1.05] md:text-5xl">
          {title}
        </h2>
        {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
      </m.div>
      <div className="mt-10">{children}</div>
    </section>
  )
}

function Persona({ name, age, role, quote, goals, pains, context, color }: { name: string; age: number; role: string; quote: string; goals: string[]; pains: string[]; context: string; color: string }) {
  return (
    <article className="rounded-3xl bg-surface p-6 ring-1 ring-line md:p-8">
      <div className="flex items-center gap-4">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-serif text-2xl text-white" style={{ background: color }} aria-hidden>
          {name[0]}
        </span>
        <div>
          <h3 className="text-xl font-bold">
            {name}, {age}
          </h3>
          <p className="text-muted">{role}</p>
        </div>
      </div>
      <blockquote className="mt-5 border-l-2 border-primary pl-4 font-serif text-xl leading-snug">“{quote}”</blockquote>
      <p className="mt-5 text-sm leading-relaxed text-muted">{context}</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <h4 className="font-mono text-xs tracking-widest text-muted uppercase">Goals</h4>
          <ul className="mt-2 space-y-1.5 text-sm">
            {goals.map((g) => (
              <li key={g} className="flex gap-2">
                <span className="text-primary" aria-hidden>
                  ✓
                </span>
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-xs tracking-widest text-muted uppercase">Frustrations</h4>
          <ul className="mt-2 space-y-1.5 text-sm">
            {pains.map((g) => (
              <li key={g} className="flex gap-2">
                <span className="text-muted" aria-hidden>
                  ✕
                </span>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

function Screens() {
  const [mode, setMode] = useState<Mode>('wire')
  return (
    <>
      <div role="radiogroup" aria-label="Fidelity" className="sticky top-[4.5rem] z-20 mx-auto mb-10 flex w-fit gap-1 rounded-full bg-surface p-1 shadow-lg ring-1 ring-line">
        {(['wire', 'final'] as const).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => setMode(k)} className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${mode === k ? 'bg-primary text-on-primary' : 'text-muted hover:text-ink'}`}>
            {k === 'wire' ? 'Wireframes' : 'Final UI'}
          </button>
        ))}
      </div>
      <ol className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {SCREENS.map((s, i) => (
          <li key={s.id}>
            <div className="relative">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div key={mode} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Phone label={`${s.title}, ${mode === 'wire' ? 'wireframe' : 'final design'}`}>
                    <Screen def={s} mode={mode} />
                  </Phone>
                </m.div>
              </AnimatePresence>
            </div>
            <h3 className="mt-5 flex items-baseline gap-2 font-semibold">
              <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>
              {s.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{s.note}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

const UI_COLORS = [
  ['bg', '#F3EDE3', '#15110E'],
  ['surface', '#FFFCF7', '#1F1A16'],
  ['ink', '#221A15', '#F3ECE4'],
  ['muted', '#6B5F56', '#A99D92'],
  ['primary', '#B4472F', '#E9846B'],
  ['brand', '#C8553D', '#C8553D'],
] as const

function Tokens() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
        <h3 className="font-semibold">Editor colours · light / dark</h3>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {UI_COLORS.map(([n, l, d]) => (
            <li key={n}>
              <span className="flex h-14 overflow-hidden rounded-xl ring-1 ring-line">
                <span className="flex-1" style={{ background: l }} />
                <span className="flex-1" style={{ background: d }} />
              </span>
              <p className="mt-1.5 text-sm font-medium">{n}</p>
              <p className="font-mono text-[11px] text-muted">
                {l} / {d}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Primary on bg is 4.64:1 (light) and 7.13:1 (dark); text on primary buttons is 5.1:1 and 6.7:1. All pass WCAG AA for normal text.
        </p>
      </div>
      <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
        <h3 className="font-semibold">Type</h3>
        <dl className="mt-4 space-y-4">
          <div>
            <dt className="font-mono text-[11px] text-muted">Bricolage Grotesque · UI & body · 400–800</dt>
            <dd className="text-3xl font-extrabold tracking-tight">Your links, woven.</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-muted">DM Serif Display · editorial theme names</dt>
            <dd className="font-serif text-3xl">Lina Haddad</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-muted">Space Mono · URLs, data, the Brutal theme</dt>
            <dd className="font-mono text-lg">#/p/NoRgNARAMglgdg…</dd>
          </div>
        </dl>
      </div>
      <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
        <h3 className="font-semibold">Shape, space & motion</h3>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          {[
            ['Radius', 'inputs 12 · cards 24 · sheets 24 top'],
            ['Spacing', '4 px base · cards 16/20 · sections 20'],
            ['Tap targets', '≥ 44 px · public links 56 px'],
            ['Elevation', 'ring-1 line · drag lift 0 18 40'],
            ['Enter', '450 ms · ease (.22, 1, .36, 1)'],
            ['Stagger', '50 ms per item · off for reduced motion'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">{k}</dt>
              <dd className="mt-0.5">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
        <h3 className="font-semibold">Page themes</h3>
        <p className="mt-1 text-sm text-muted">Each theme is one token object: background, text, muted, button style, hover, avatar, chip and fonts.</p>
        <ul className="mt-4 grid grid-cols-4 gap-2.5">
          {(Object.keys(THEMES) as ThemeId[]).map((id) => {
            const th = THEMES[id]
            return (
              <li key={id} className="text-center">
                <span className="mx-auto flex aspect-square w-full items-center justify-center rounded-2xl ring-1 ring-line" style={{ background: th.bg }}>
                  <span className="h-3 w-3/5" style={{ ...th.button, boxShadow: 'none', borderWidth: th.button.border ? 1.5 : undefined }} />
                </span>
                <span className="mt-1 block text-xs">{th.name}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

const RESULTS = [
  ['0', 'servers, databases or accounts. The page lives in the link.'],
  ['~620', 'characters for a typical shared page, small enough for a QR code (limit ≈ 2,900).'],
  ['100', 'Lighthouse accessibility score for the editor and for shared pages.'],
  ['100', 'Lighthouse performance score for a shared page on mobile.'],
  ['360 px', 'the smallest width tested, with no horizontal scrolling anywhere.'],
  ['8', 'themes, each a single token object, so adding one is about 15 lines.'],
]

export default function App() {
  const [dark, setDark] = useState(() => loadJSON('case-study:dark', matchMedia('(prefers-color-scheme: dark)').matches, (v) => typeof v === 'boolean'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    saveJSON('case-study:dark', dark)
  }, [dark])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" onClick={(e) => (e.preventDefault(), scrollTo('main'))} className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5">
            <Logo size={30} />
            <p className="text-sm leading-tight">
              <span className="font-bold">Nasij</span>
              <span className="hidden text-muted sm:inline"> · case study</span>
            </p>
            <nav aria-label="Sections" className="ms-6 hidden gap-1 xl:flex">
              {NAV.map(([id, l]) => (
                <button key={id} type="button" onClick={() => scrollTo(id)} className="rounded-full px-3 py-1.5 text-sm text-muted hover:bg-ink/5 hover:text-ink">
                  {l}
                </button>
              ))}
            </nav>
            <div className="ms-auto flex items-center gap-2">
              <button type="button" onClick={() => setDark((d) => !d)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink">
                {dark ? '☀' : '☾'}
              </button>
              <a href={APP} className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold whitespace-nowrap text-on-primary">
                Open the app ↗
              </a>
            </div>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 outline-none">
          <section className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
            <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <p className="font-mono text-xs tracking-widest text-primary uppercase">UI/UX case study</p>
              <h1 className="mt-4 font-serif text-5xl leading-[1] md:text-7xl">
                A link-in-bio page that <em className="text-primary">lives in its own link</em>.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Nasij lets anyone build a one-page profile of their links and share it as a URL or QR code, with no sign-up and no server. This is how it was designed, from the first flat form to the shipped app.
              </p>
              <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-8 gap-y-4 text-sm sm:grid-cols-3">
                {[
                  ['Role', 'UX, UI & front-end'],
                  ['Scope', 'Solo, concept to launch'],
                  ['Platform', 'Mobile-first web'],
                  ['Stack', 'React · Tailwind · Framer Motion'],
                  ['Constraint', 'Static hosting only'],
                  ['Year', '2026'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">{k}</dt>
                    <dd className="mt-0.5 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={APP} className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-on-primary">
                  Try Nasij live ↗
                </a>
                <a href={REPO} className="inline-flex h-12 items-center rounded-full px-6 font-semibold ring-1 ring-line hover:ring-ink/30">
                  Source code
                </a>
              </div>
            </m.div>
            <m.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: -3 }} transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="mx-auto w-full max-w-[280px]">
              <Phone label="The shared Nasij page in the Zellige theme">
                <Screen def={SCREENS.find((s) => s.id === 'public')!} mode="final" />
              </Phone>
            </m.div>
          </section>

          <Section id="problem" n="01 · Problem" title="Sharing more than one link shouldn’t need an account." lead="Instagram and TikTok bios allow one link. Link-in-bio services solve that, but they ask for sign-up and email, then keep your page on their servers.">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ['Friction', 'The people who need this most (small makers, market stalls, students) are the least likely to want another account and password.'],
                ['Ownership', 'If the service closes or changes its free plan, the page and its links go with it.'],
                ['Constraint', 'The product had to run on free static hosting: no backend, no database, no API keys.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-3xl bg-surface p-6 ring-1 ring-line">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-3xl font-serif text-3xl leading-tight md:text-4xl">
              <span className="text-muted">How might we</span> let someone publish a good-looking page of links in under two minutes, on a phone, with nothing to sign up for and nothing to host?
            </p>
            <div className="mt-8 rounded-3xl bg-primary/10 p-6 md:p-8">
              <h3 className="font-semibold">The key idea</h3>
              <p className="mt-2 max-w-3xl leading-relaxed">
                Put the page <em>in</em> the URL. The profile is packed into a compact array, compressed with lz-string and stored in the hash (<code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm">#/p/…</code>). Anyone who opens the link gets the page, with no server in between. The rest of the
                design follows from this trade-off: the link changes whenever the page does, and its length is a design material.
              </p>
            </div>
          </Section>

          <Section id="personas" n="02 · Personas" title="Two people, two ways of sharing." lead="Proto-personas based on the kinds of creators the product is for. They are fictional, used to make decisions concrete rather than as research findings.">
            <div className="grid gap-6 lg:grid-cols-2">
              <Persona
                name="Lina"
                age={27}
                role="Illustrator & ceramicist, Oran"
                color="#C8553D"
                quote="My shop, my portfolio and my commissions form are three different links, and Instagram gives me one."
                context="Works almost entirely from her phone. Changes her links every few weeks: a new zine, a workshop date, a sold-out collection. Cares how the page looks; it is part of her brand."
                goals={['Edit and republish from her phone in minutes', 'A page that matches her style', 'Hide a link temporarily without deleting it']}
                pains={['Sign-up walls and email confirmations', 'Generic templates that all look alike', 'Not knowing what visitors will see']}
              />
              <Persona
                name="Yacine"
                age={41}
                role="Runs a coffee-roasting stall at weekend markets"
                color="#0F4C4A"
                quote="People ask for my WhatsApp and my Instagram while I’m busy grinding coffee. I need one thing they can scan."
                context="Not very technical. Uses WhatsApp and Facebook. Wants to print a QR code on a card for the stand and never think about it again."
                goals={['A printable QR code', 'WhatsApp, Instagram and a map link in one place', 'Something that keeps working without maintenance']}
                pains={['Long URLs that break when he copies them', 'Anything that needs a password he’ll forget', 'Small text and small buttons']}
              />
            </div>
          </Section>

          <Section id="flow" n="03 · User flow" title="Two lanes joined by one link." lead="The creator’s path ends where the visitor’s begins. Because the link carries the data, the visitor lane needs a failure branch for links that were truncated or edited.">
            <Flow />
          </Section>

          <Section id="screens" n="04 · Wireframes → final UI" title="Eight mobile screens, from boxes to pixels." lead="Each screen is built once from the same components, and the toggle switches between low-fidelity wireframe and final UI. Mobile is the primary layout; desktop places the preview beside the form.">
            <Screens />
          </Section>

          <Section id="tokens" n="05 · Design tokens" title="A warm editor, eight loud pages." lead="The editor stays calm and neutral so the user’s chosen theme is the loudest thing on screen.">
            <Tokens />
          </Section>

          <Section id="iteration" n="06 · Before / after" title="What changed after the first concept." lead="Drag the slider to compare the v1 publish step with the shipped one. Every change traces back to a persona’s goal or frustration.">
            <BeforeAfter />
          </Section>

          <Section id="results" n="07 · Results" title="Shipped, measured, and honest about the trade-offs.">
            <ul className="grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
              {RESULTS.map(([n, d]) => (
                <li key={d} className="bg-surface p-6">
                  <p className="font-serif text-5xl text-primary">{n}</p>
                  <p className="mt-2 leading-relaxed text-muted">{d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
                <h3 className="font-semibold">Trade-offs I accepted</h3>
                <ul className="mt-3 space-y-2 leading-relaxed text-muted">
                  <li>· Editing the page means sharing a new link: old links keep showing the old page.</li>
                  <li>· Photo avatars make links long. The app explains this and suggests initials when the QR limit is hit.</li>
                  <li>· No visit analytics, by design: there is nothing to count them with.</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-surface p-6 ring-1 ring-line">
                <h3 className="font-semibold">What I’d explore next</h3>
                <ul className="mt-3 space-y-2 leading-relaxed text-muted">
                  <li>· An optional short-link step for people who prefer short URLs.</li>
                  <li>· Custom theme colours with automatic contrast checking.</li>
                  <li>· Testing the flow with real market vendors, timing the first publish.</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 flex flex-col items-start gap-6 rounded-[2rem] bg-ink p-8 text-bg md:flex-row md:items-center md:justify-between md:p-12">
              <div>
                <p className="font-serif text-3xl md:text-4xl">Build your own page in two minutes.</p>
                <p className="mt-2 opacity-70">No account. Your data stays in your browser.</p>
              </div>
              <a href={APP} className="inline-flex h-12 shrink-0 items-center rounded-full bg-primary px-6 font-semibold text-on-primary">
                Open Nasij ↗
              </a>
            </div>
          </Section>
        </main>

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted">
            <p>Design & code by El haithem Said Berarma · 2026</p>
            <p className="flex gap-4">
              <a href={APP} className="hover:text-ink">
                Live app
              </a>
              <a href={REPO} className="hover:text-ink">
                App repo
              </a>
              <a href="https://github.com/ElhaithemSaidBerarma/link-in-bio-case-study" className="hover:text-ink">
                This case study’s repo
              </a>
            </p>
          </div>
        </footer>
      </MotionConfig>
    </LazyMotion>
  )
}
