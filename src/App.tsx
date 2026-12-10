import { createContext, Fragment, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Mail, Moon, Sun, X } from 'lucide-react'
import SkillIcon from './SkillIcon'
import credits from './credits.json'
import {
  awards,
  cards,
  education,
  experience,
  header,
  leadership,
  otherProjects,
  projects,
  publications,
  skills,
  summary,
  training,
  ui,
  type Bullet,
  type Entry,
  type L,
  type Lang,
  type Link,
} from './content'

type Theme = 'light' | 'dark'
const THEME_KEY = 'portfolio-theme-preference'
const LANG_KEY = 'portfolio-lang'
const EMAIL = 'jaewang1535@ajou.ac.kr'

// Tabs are hash routes (#projects), so links, reloads and the back button all work on GitHub Pages.
const TABS = ['overview', 'experience', 'projects', 'papers', 'skills'] as const
type Tab = (typeof TABS)[number]
const ALIAS: Record<string, Tab> = {
  top: 'overview',
  summary: 'overview',
  education: 'overview',
  leadership: 'experience',
  publications: 'papers',
  awards: 'papers',
  training: 'skills',
}
const tabFromHash = (): Tab | null => {
  const h = window.location.hash.slice(1)
  return (TABS as readonly string[]).includes(h) ? (h as Tab) : (ALIAS[h] ?? null)
}

// credits.json maps slugs to files and keeps each photo's Unsplash source (attribution optional under the Unsplash License)
const photos = new Map(credits.map((p) => [p.slug, p]))
const imgSrc = (slug?: string) => {
  const p = slug ? photos.get(slug) : undefined
  return p ? `${import.meta.env.BASE_URL}${p.file}` : undefined
}
const SPLINE_SRC = 'https://unpkg.com/@splinetool/viewer@1.0.9/build/spline-viewer.js'
// Demo only, at the owner's request: hide the "Built with Spline" badge. Set to false (or credit Spline
// in the footer) before the public launch; Spline's free plan expects the badge.
const HIDE_SPLINE_BADGE = true

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage blocked: the choice lasts for this visit only */
  }
}

/** **bold**, ==accent figure==, _italic_, [link](url) */
function rich(s: string): ReactNode[] {
  return s.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*.+?\*\*|==.+?==|_[^_]+_)/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
    if (link)
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="link link-accent">
          {link[1]}
        </a>
      )
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**'))
      return <strong key={i}>{rich(part.slice(2, -2))}</strong>
    if (part.length > 4 && part.startsWith('==') && part.endsWith('==')) return <mark key={i}>{part.slice(2, -2)}</mark>
    if (part.length > 2 && part.startsWith('_') && part.endsWith('_')) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

const LangCtx = createContext<Lang>('en')
const useT = () => {
  const lang = useContext(LangCtx)
  return (l: L) => l[lang]
}
// one dialog for every entry; cards ask for it through this
const OpenCtx = createContext<(e: Entry) => void>(() => {})

/** The owner's Spline DNA scene. Drag turns it; the wheel always scrolls the page, never zooms the scene. */
function Spline({ className }: { className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!document.querySelector(`script[src="${SPLINE_SRC}"]`)) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = SPLINE_SRC
      document.head.appendChild(s)
    }
    const el = ref.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      e.stopPropagation()
      window.scrollBy(e.deltaX, e.deltaY)
    }
    el.addEventListener('wheel', onWheel, { capture: true, passive: false })

    // The badge lives in the viewer's open shadow root, and Spline re-sets its inline display when the
    // scene finishes loading; an !important rule inside the shadow root outranks that whenever it lands.
    let tries = 0
    const badge = HIDE_SPLINE_BADGE
      ? window.setInterval(() => {
          const root = el.querySelector('spline-viewer')?.shadowRoot
          if (root && !root.querySelector('style[data-hide-badge]')) {
            const css = document.createElement('style')
            css.dataset.hideBadge = ''
            css.textContent = '#logo { display: none !important; }'
            root.appendChild(css)
          }
          if (root || ++tries > 240) window.clearInterval(badge)
        }, 100)
      : 0
    return () => {
      el.removeEventListener('wheel', onWheel, { capture: true })
      window.clearInterval(badge)
    }
  }, [])
  return (
    <div ref={ref} className={className}>
      <spline-viewer url="https://prod.spline.design/GinCz5XdizMHBrvQ/scene.splinecode" />
    </div>
  )
}

function ExtLinks({ links }: { links: Link[] }) {
  return links.map((l) => (
    <a
      key={l.href}
      href={l.href}
      target="_blank"
      rel="noopener noreferrer"
      className="link inline-flex items-center gap-0.5 not-italic"
    >
      {l.label}
      <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
    </a>
  ))
}

function Bullets({ items }: { items: Bullet[] }) {
  const t = useT()
  return (
    <ul className="bullets mt-4 space-y-2.5">
      {items.map((b, i) => (
        <li key={i} className="grid grid-cols-[1.25rem_minmax(0,1fr)]">
          <span aria-hidden="true" className="text-muted">
            –
          </span>
          <p>
            {b.lead && <span className="text-muted">{t(b.lead)} </span>}
            {rich(t(b.text))}
          </p>
        </li>
      ))}
    </ul>
  )
}

/** A labelled block inside a tab: label column on the left, content on the right (the resume's grid). */
function Section({
  label,
  children,
  first = false,
  flat = false,
}: {
  label?: L
  children: ReactNode
  first?: boolean
  flat?: boolean
}) {
  const t = useT()
  if (!label) return <div className="wrap pb-16 md:pb-20">{children}</div>
  if (flat)
    return (
      <section className="wrap">
        <div className={`py-12 md:py-16 ${first ? 'pt-0 md:pt-0' : 'border-t border-rule'}`}>
          <h2 className="mb-8 text-[1.25rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">{t(label)}</h2>
          {children}
        </div>
      </section>
    )
  return (
    <section className="wrap">
      <div className={`cols py-12 md:py-16 ${first ? '' : 'border-t border-rule'}`}>
        <h2 className="mb-6 text-[1.25rem] font-extrabold leading-tight tracking-[-0.02em] text-ink md:sticky md:top-32 md:mb-0 md:self-start">
          {t(label)}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

function PageTitle({ children }: { children: ReactNode }) {
  return (
    <div className="wrap pb-8 pt-10 md:pb-12 md:pt-16">
      <h1 className="page-title">{children}</h1>
    </div>
  )
}

function Photo({ slug, className = '' }: { slug?: string; className?: string }) {
  const src = imgSrc(slug)
  if (!src) return null
  return (
    <div className={`overflow-hidden bg-rule ${className}`}>
      <img
        src={src}
        alt=""
        width={960}
        height={720}
        loading="lazy"
        decoding="async"
        className="photo h-full w-full object-cover"
      />
    </div>
  )
}

/** Brief card: what it is, the figure that matters, the stack. The resume entry opens in the dialog. */
function Card({ e, wide = false, className = '' }: { e: Entry; wide?: boolean; className?: string }) {
  const t = useT()
  const open = useContext(OpenCtx)
  const c = cards[e.id]
  return (
    <article
      className={`card group flex flex-col overflow-hidden ${wide ? 'md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]' : ''} ${className}`}
    >
      <Photo slug={e.image} className={wide ? 'aspect-[16/10] md:aspect-auto md:h-full' : 'aspect-[16/10]'} />
      <div className={`flex flex-1 flex-col ${wide ? 'p-6 md:p-8' : 'p-5 md:p-6'}`}>
        <p className="tabular flex flex-wrap justify-between gap-x-4 text-[0.8125rem] text-muted">
          <span>{t(e.period)}</span>
          {e.place && <span>{t(e.place)}</span>}
        </p>
        <h3
          className={`mt-1.5 font-bold leading-snug tracking-[-0.015em] text-ink ${wide ? 'text-[1.375rem]' : 'text-[1.0625rem]'}`}
        >
          {t(e.title)}
        </h3>
        {e.sub && <p className="mt-0.5 text-[0.875rem] text-muted">{t(e.sub)}</p>}
        {c && <p className={`mt-3 ${wide ? '' : 'text-[0.9375rem]'}`}>{t(c.brief)}</p>}
        {c?.highlights && (
          <ul className={`figures mt-3 space-y-1 ${wide ? 'text-[0.9375rem]' : 'text-[0.875rem]'}`}>
            {c.highlights.map((h) => (
              <li key={h.en} className="grid grid-cols-[1rem_minmax(0,1fr)]">
                <span aria-hidden="true" className="text-muted">
                  –
                </span>
                <span>{rich(t(h))}</span>
              </li>
            ))}
          </ul>
        )}
        {c?.tags && <p className="mt-4 text-[0.8125rem] italic text-muted">{c.tags.join(' · ')}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-5 text-[0.875rem]">
          <button
            type="button"
            onClick={() => open(e)}
            aria-haspopup="dialog"
            className="details-btn inline-flex min-h-10 items-center gap-1.5 font-semibold text-ink"
          >
            {t(ui.details)}
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" className="transition-transform" />
            <span className="sr-only">: {t(e.title)}</span>
          </button>
          {e.links && (
            <span className="flex flex-wrap gap-x-3 text-muted">
              <ExtLinks links={e.links} />
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

function Detail({ entry, onClose }: { entry: Entry | null; onClose: () => void }) {
  const t = useT()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (entry && d && !d.open) d.showModal()
  }, [entry])
  const close = () => ref.current?.close()
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(ev) => ev.target === ev.currentTarget && close()}
      aria-labelledby="detail-h"
      className="detail"
    >
      {entry && (
        <div>
          <button
            type="button"
            onClick={close}
            aria-label={t(ui.close)}
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-paper/80 text-ink backdrop-blur transition-colors hover:text-accent"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
          {imgSrc(entry.image) && <img src={imgSrc(entry.image)} alt="" className="aspect-[21/9] w-full object-cover" />}
          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id="detail-h" className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em] text-ink">
                {t(entry.title)}
              </h2>
              <p className="tabular text-[0.9375rem] text-muted">{t(entry.period)}</p>
            </div>
            {(entry.sub || entry.place) && (
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 text-[0.9375rem] text-muted">
                <p>{entry.sub && t(entry.sub)}</p>
                {entry.place && <p>{t(entry.place)}</p>}
              </div>
            )}
            {(entry.meta || entry.links) && (
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[0.9375rem] italic text-muted">
                {entry.meta && <span>{t(entry.meta)}</span>}
                {entry.meta && entry.links && <span aria-hidden="true">/</span>}
                {entry.links && <ExtLinks links={entry.links} />}
              </p>
            )}
            <Bullets items={entry.bullets} />
          </div>
        </div>
      )}
    </dialog>
  )
}

function Plain({ e }: { e: Entry }) {
  const t = useT()
  return (
    <article>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="text-[1.0625rem] font-bold leading-snug text-ink">{t(e.title)}</h3>
        <p className="tabular text-[0.9375rem] text-muted">{t(e.period)}</p>
      </div>
      {(e.sub || e.place) && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 text-[0.9375rem] text-muted">
          <p>{e.sub && t(e.sub)}</p>
          {e.place && <p>{t(e.place)}</p>}
        </div>
      )}
      {e.links && (
        <p className="mt-0.5 flex gap-x-3 text-[0.9375rem] text-muted">
          <ExtLinks links={e.links} />
        </p>
      )}
      <Bullets items={e.bullets} />
    </article>
  )
}

// split "a, b (c, d); e" on top-level commas and semicolons
const chips = (s: string) => s.split(/[;,]\s*(?![^()]*\))/).filter(Boolean)

const featured = projects.filter((p) => cards[p.id]?.featured)
const rest = projects.filter((p) => !cards[p.id]?.featured)
// rows of three; a trailing pair spans the row as two wider cards
const spanOf = (i: number) => (rest.length % 3 === 2 && i >= rest.length - 2 ? 'lg:col-span-3' : 'lg:col-span-2')

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )
  const [lang, setLang] = useState<Lang>(() => (document.documentElement.lang === 'ko' ? 'ko' : 'en'))
  const [tab, setTab] = useState<Tab>(() => tabFromHash() ?? 'overview')
  const [active, setActive] = useState<Entry | null>(null)
  const [onHero, setOnHero] = useState(true)
  const mainRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const t = (l: L) => l[lang]
  const tabLabel = (id: Tab) => ui.nav.find((n) => n.id === id)!.label

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    const page = tab === 'overview' ? ui.role[lang].replace('\n', ' ') : tabLabel(tab)[lang]
    document.title = `Jae Wang Lee · ${page}`
  }, [lang, tab])

  // hash → tab; a non-tab hash (#contact) is an ordinary in-page anchor and leaves the tab alone
  useEffect(() => {
    const onHash = () => {
      const next = tabFromHash()
      if (!next) return
      setTab(next)
      window.scrollTo({ top: 0, behavior: 'instant' })
      mainRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // while the black hero is under the nav, the nav takes the hero's tokens (no light bar over a black hero)
  useEffect(() => {
    const hero = document.getElementById('top')
    const update = () =>
      setOnHero(tab === 'overview' && !!hero && hero.getBoundingClientRect().bottom > (navRef.current?.offsetHeight ?? 56))
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [tab])

  useEffect(() => {
    document
      .querySelector('.tab-strip [aria-current="page"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  }, [tab])

  // follow the OS theme until the visitor picks one
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem(THEME_KEY)
      } catch {
        /* ignore */
      }
      if (saved !== 'light' && saved !== 'dark') setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    save(THEME_KEY, next)
  }
  const chooseLang = (next: Lang) => {
    setLang(next)
    save(LANG_KEY, next)
  }

  const tabLinks = (cls: string) =>
    TABS.map((id) => (
      <li key={id} className="shrink-0">
        <a href={`#${id}`} aria-current={tab === id ? 'page' : undefined} className={`tab ${cls}`}>
          {t(tabLabel(id))}
        </a>
      </li>
    ))

  const currently = header.rows.find((r) => r.label.en === 'Currently')!

  return (
    <LangCtx.Provider value={lang}>
      <OpenCtx.Provider value={setActive}>
        <a href="#main" className="skip">
          {t(ui.skip)}
        </a>

        <nav
          ref={navRef}
          aria-label="Primary"
          className={`site-nav fixed inset-x-0 top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md ${onHero ? 'on-dark' : ''}`}
        >
          <div className="edge flex h-14 items-center justify-between gap-4">
            <a href="#overview" className="font-extrabold tracking-[-0.02em] text-ink">
              Jae Wang Lee
            </a>
            <ul className="hidden h-full gap-7 md:flex">{tabLinks('h-full text-[0.9375rem]')}</ul>
            <div className="flex items-center">
              <div role="group" aria-label={t(ui.language)} className="flex items-center text-[0.8125rem] font-semibold">
                {(['en', 'ko'] as const).map((l, i) => (
                  <Fragment key={l}>
                    {i > 0 && (
                      <span aria-hidden="true" className="text-rule-strong">
                        /
                      </span>
                    )}
                    <button
                      type="button"
                      lang={l}
                      aria-pressed={lang === l}
                      onClick={() => chooseLang(l)}
                      className={`min-h-10 px-1.5 tracking-[0.06em] transition-colors ${
                        lang === l ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {l === 'en' ? 'EN' : 'KO'}
                    </button>
                  </Fragment>
                ))}
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t(theme === 'dark' ? ui.toLight : ui.toDark)}
                className="-mr-2 ml-1 grid size-10 place-items-center text-text transition-colors hover:text-ink"
              >
                {theme === 'dark' ? <Sun size={17} strokeWidth={1.75} /> : <Moon size={17} strokeWidth={1.75} />}
              </button>
            </div>
          </div>
          {/* phones: the tabs as a scrollable strip instead of a hidden menu */}
          <ul aria-label={t(ui.tabs)} className="tab-strip edge flex h-11 gap-5 overflow-x-auto border-t border-rule md:hidden">
            {tabLinks('h-full text-[0.875rem]')}
          </ul>
        </nav>

        {/* the hero stays mounted so the Spline scene loads once; hidden off the overview. Always dark: the scene is. */}
        <header
          id="top"
          hidden={tab !== 'overview'}
          className="hero relative overflow-hidden pt-[6.25rem] md:flex md:min-h-[100svh] md:items-center md:pt-14"
        >
          <div className="edge hero-grid pointer-events-none relative py-10 md:static md:py-24">
            <div className="enter relative z-10 [grid-area:intro]">
              <h1 className="display">
                <span className="block text-ink">JAE WANG LEE</span>
                <span className="block text-muted">{t(ui.display)}</span>
              </h1>
              <p className="mt-6 whitespace-pre-line text-[1.125rem] font-semibold leading-snug tracking-[-0.01em] text-ink md:whitespace-normal md:text-[1.25rem]">
                {t(ui.role)}
              </p>
              <p className="mt-3 max-w-[30rem] text-[0.9375rem] text-muted md:text-base">{t(ui.thesis)}</p>
            </div>

            <Spline className="spline-slot pointer-events-auto [grid-area:helix]" />

            <div className="enter relative z-10 [grid-area:rows]" style={{ animationDelay: '120ms' }}>
              <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[0.875rem] leading-relaxed">
                <dt className="text-muted">{t(currently.label)}</dt>
                <dd className="text-ink">
                  {currently.lines.map((l) => (
                    <span key={l.text.en} className="block">
                      {t(l.text)}
                    </span>
                  ))}
                </dd>
              </dl>
            </div>
            <div
              className="enter pointer-events-auto relative z-10 flex flex-wrap items-center gap-3 [grid-area:cta]"
              style={{ animationDelay: '160ms' }}
            >
              <a href="#projects" className="btn btn-solid">
                {t(ui.seeWork)}
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
              <a href={`mailto:${EMAIL}`} className="btn btn-line">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                {t(ui.email)}
              </a>
            </div>
          </div>
          <p className="pointer-events-none absolute bottom-6 left-[var(--pad)] hidden text-[0.75rem] text-muted md:block">
            {t(ui.dragHint)}
          </p>
        </header>

        <main id="main" ref={mainRef} tabIndex={-1} className={`outline-none ${tab === 'overview' ? '' : 'pt-[6.25rem] md:pt-14'}`}>
          {tab === 'overview' && (
            <>
              <Section label={ui.sections.summary}>
                <p className="max-w-[44rem] text-[1.125rem] leading-[1.65] text-ink md:text-[1.25rem] md:leading-[1.6]">
                  {rich(t(summary.lead))}
                </p>
                {/* the four facts a reader should keep, one per line instead of one long sentence */}
                <dl className="mt-8 max-w-[44rem] divide-y divide-rule border-y border-rule">
                  {summary.points.map((p) => (
                    <div key={p.label.en} className="grid gap-1 py-3.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-6">
                      <dt className="text-[0.9375rem] font-semibold text-ink">{t(p.label)}</dt>
                      <dd>{rich(t(p.text))}</dd>
                    </div>
                  ))}
                </dl>
                <dl className="mt-10 grid max-w-[44rem] gap-x-6 gap-y-3 text-[0.9375rem] sm:grid-cols-[8rem_minmax(0,1fr)]">
                  {header.rows
                    .filter((r) => r.label.en === 'Contact' || r.label.en === 'Online')
                    .map((row) => (
                      <Fragment key={row.label.en}>
                        <dt className="text-muted">{t(row.label)}</dt>
                        <dd className="text-ink">
                          {row.lines.map((line) => (
                            <span key={line.text.en} className="mr-4 inline-block">
                              {'href' in line && line.href ? (
                                <a
                                  className="link"
                                  href={line.href}
                                  {...(line.href.startsWith('http')
                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                    : {})}
                                >
                                  {t(line.text)}
                                </a>
                              ) : (
                                t(line.text)
                              )}
                            </span>
                          ))}
                        </dd>
                      </Fragment>
                    ))}
                </dl>
              </Section>
              <Section label={ui.sections.education}>
                <Plain e={education} />
              </Section>
            </>
          )}

          {tab === 'experience' && (
            <>
              <PageTitle>{t(ui.sections.experience)}</PageTitle>
              <Section>
                <div className="space-y-6">
                  {experience.map((e) => (
                    <Card key={e.id} e={e} wide />
                  ))}
                </div>
              </Section>
              <Section label={ui.sections.leadership} flat>
                <div className="grid gap-10 lg:grid-cols-2">
                  {leadership.map((e) => (
                    <Plain key={e.id} e={e} />
                  ))}
                </div>
              </Section>
            </>
          )}

          {tab === 'projects' && (
            <>
              <PageTitle>{t(ui.sections.projects)}</PageTitle>
              <Section>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
                  {featured.map((e) => (
                    <Card key={e.id} e={e} className="lg:col-span-3" />
                  ))}
                  {rest.map((e, i) => (
                    <Card key={e.id} e={e} className={spanOf(i)} />
                  ))}
                </div>
              </Section>
              <Section label={ui.sections.other} flat>
                <div className="grid gap-8 lg:grid-cols-2">
                  {otherProjects.map((e) => (
                    <Plain key={e.id} e={e} />
                  ))}
                </div>
              </Section>
            </>
          )}

          {tab === 'papers' && (
            <>
              <PageTitle>{t(tabLabel('papers'))}</PageTitle>
              <Section label={ui.sections.publications} first>
                <ol className="space-y-6">
                  {publications.map((p) => (
                    <li key={p.tag} className="grid grid-cols-[2.75rem_minmax(0,1fr)]">
                      <span className="tabular text-muted">[{p.tag}]</span>
                      <p>
                        {rich(t(p.text))}
                        {p.links.length > 0 && (
                          <span className="ml-2 inline-flex flex-wrap gap-x-3 text-[0.9375rem] text-muted">
                            <ExtLinks links={p.links} />
                          </span>
                        )}
                      </p>
                    </li>
                  ))}
                </ol>
              </Section>
              <Section label={ui.sections.awards}>
                <ul className="divide-y divide-rule border-y border-rule">
                  {awards.map((a) => (
                    <li key={a.title.en + a.date.en} className="flex flex-wrap justify-between gap-x-8 gap-y-0.5 py-3.5">
                      <p className="min-w-0 max-w-[42rem]">
                        <strong>{t(a.title)}</strong>
                        <span className="text-muted"> · {t(a.detail)}</span>
                      </p>
                      <p className="tabular shrink-0 text-muted">{t(a.date)}</p>
                    </li>
                  ))}
                </ul>
              </Section>
            </>
          )}

          {tab === 'skills' && (
            <>
              <PageTitle>{t(tabLabel('skills'))}</PageTitle>
              <Section label={ui.sections.skills} first flat>
                <dl className="space-y-6">
                  {skills.map((s) => (
                    <div key={s.label.en} className="grid gap-2 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-6">
                      <dt className="font-semibold text-ink">{t(s.label)}</dt>
                      <dd className="flex flex-wrap gap-1.5">
                        {chips(s.items).map((item) => (
                          <span key={item} className="chip">
                            <SkillIcon name={item} />
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Section>
              <Section label={ui.sections.training} flat>
                <Card e={training} />
              </Section>
            </>
          )}
        </main>

        <footer id="contact" aria-label={t(ui.sections.contact)} className="wrap">
          <div className="flex flex-col gap-4 border-t border-rule py-10 md:flex-row md:items-baseline md:justify-between">
            <a href={`mailto:${EMAIL}`} className="link text-[1.0625rem] font-semibold text-ink">
              {EMAIL}
            </a>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-text">
              <li>
                <a className="link" href="tel:+821095481535">
                  +82-10-9548-1535
                </a>
              </li>
              <li>
                <ExtLinks links={[{ label: 'GitHub', href: 'https://github.com/zaeee-wang' }]} />
              </li>
              <li>
                <ExtLinks links={[{ label: 'ORCID', href: 'https://orcid.org/0009-0002-7228-1270' }]} />
              </li>
              <li>
                <ExtLinks links={[{ label: 'arXiv', href: 'https://arxiv.org/abs/2611.02319' }]} />
              </li>
            </ul>
          </div>
          <p className="border-t border-rule py-6 text-[0.8125rem] text-muted">© 2026 Jae Wang Lee</p>
        </footer>

        <Detail entry={active} onClose={() => setActive(null)} />
      </OpenCtx.Provider>
    </LangCtx.Provider>
  )
}
