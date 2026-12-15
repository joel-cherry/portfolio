import { projects } from '../data/content'
import { bg } from '../lib/palette'
import { LinkButtons, Scallop, SectionLabel, Tags } from './ui'
import HandMusicPlayground from './HandMusicPlayground'

function ResearchCard({ className = '' }) {
  const r = projects.research
  return (
    <article
      className={`brutal lined-paper relative flex flex-col gap-4 overflow-hidden p-5 pl-14 sm:p-7 sm:pl-16 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:pr-12 ${className}`}
    >
      {/* folded corner */}
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-10 w-10 border-b-3 border-l-3 border-ink bg-retro-mustard"
        style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
      />
      <span aria-hidden="true" className="absolute right-0 top-0 h-10 w-10 bg-cream" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }} />

      {/* Desktop: title block on the left, abstract and links on the right. */}
      <div className="flex flex-col gap-4">
        <p className="font-display text-xs tracking-widest">{r.kicker}</p>
        <h3 className="font-display text-lg leading-tight sm:text-2xl">{r.title}</h3>
        <p className="text-sm font-semibold">
          {r.authors}
          <br />
          <span className="italic">{r.venue}</span>, {r.year}
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <p className="leading-relaxed">{r.abstract}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
          <LinkButtons links={r.links} color="mustard" />
          <span className="stamp rotate-[-10deg] text-sm">{r.stamp}</span>
        </div>
      </div>
    </article>
  )
}

/** Small boxed feature notes in a 2-column grid. */
function Highlights({ items, className = '' }) {
  return (
    <ul className={`hidden gap-3 sm:grid-cols-2 lg:grid ${className}`}>
      {items.map((h) => (
        <li key={h.title} className="border-2 border-ink bg-paper p-3 shadow-brutal-sm">
          <p className="font-display text-xs tracking-wider">
            <span aria-hidden="true">{h.icon}</span> {h.title}
          </p>
          <p className="mt-1 text-sm leading-snug">{h.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** Weighted scoring criteria as horizontal bars. */
function Rubric({ rubric }) {
  const max = Math.max(...rubric.items.map((i) => i.weight))
  return (
    <div className="hidden border-3 border-ink bg-paper p-3 lg:block">
      <p className="mb-2 font-display text-[11px] tracking-widest">{rubric.label}</p>
      <ul className="grid gap-1.5 text-sm">
        {rubric.items.map((i) => (
          <li key={i.label} className="grid grid-cols-[minmax(0,9.5rem)_1fr_2.5rem] items-center gap-2">
            <span className="truncate font-medium">{i.label}</span>
            <span className="h-3 border-2 border-ink bg-cream" aria-hidden="true">
              <span className="block h-full bg-retro-red" style={{ width: `${(i.weight / max) * 100}%` }} />
            </span>
            <span className="text-right font-bold tabular-nums">{i.weight}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Finger-count → chord key for the original Hand Music app. */
function GestureKey({ gestures }) {
  return (
    <div className="hidden border-3 border-ink bg-paper p-3 lg:block">
      <p className="mb-2 font-display text-[11px] tracking-widest">{gestures.label}</p>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-4">
        {gestures.items.map((g) => (
          <li key={g.name} className="flex flex-col items-center border-2 border-ink bg-cream px-1 py-2 text-center">
            <span className="text-2xl leading-none" aria-hidden="true">{g.hand}</span>
            <span className="mt-1 font-display text-sm">{g.chord}</span>
            <span className="text-[11px] font-medium leading-tight">{g.name}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm font-medium">↶ {gestures.tilt}&nbsp;↷</p>
    </div>
  )
}

function ProjectCard({ p, className = '' }) {
  return (
    <article className={`brutal relative flex flex-col gap-4 p-5 sm:p-7 lg:p-6 lg:grid lg:grid-cols-2 lg:gap-x-8 ${bg[p.color]} ${className}`}>
      {/* Desktop: two columns. Phones: the wrappers use display:contents, and `order`
          keeps tags and links last, so the single-column order is unchanged. */}
      <div className="contents lg:flex lg:flex-col lg:gap-4">
      <SectionLabel className="self-start">{p.kicker}</SectionLabel>
      <h3 className="h-3d text-[clamp(1.6rem,3.4vw,2.4rem)] text-paper">{p.title}</h3>
      <p className="leading-relaxed">{p.description}</p>

      {p.flow && (
        <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          {p.flow.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="border-2 border-ink bg-paper px-2 py-1">{step}</span>
              {i < p.flow.length - 1 && <span aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      )}

      {p.languages && (
        <div className="flex flex-wrap gap-2">
          {p.languages.map((l) => (
            <span key={l} className="rounded-full border-2 border-ink bg-retro-salmon px-3 py-0.5 text-sm font-bold">
              {l}
            </span>
          ))}
        </div>
      )}

      <div className="order-2 lg:order-none">
        <Tags items={p.tags} />
      </div>
      <div className="order-3 mt-auto pt-2 lg:order-none">
        <LinkButtons links={p.links} color="white" />
      </div>
      </div>

      <div className="contents lg:flex lg:flex-col lg:gap-4">
      {p.sample && (
        <div className={`${p.sample.desktopOnly ? 'hidden lg:grid' : 'grid'} gap-2 border-3 border-ink bg-paper p-3 text-sm`} aria-label="Example conversation">
          {p.sample.label && <p className="font-display text-[11px] tracking-widest">{p.sample.label}</p>}
          <p className="ml-auto max-w-[85%] border-2 border-ink bg-retro-mustard px-3 py-2 font-medium">{p.sample.q}</p>
          <div className="max-w-[90%] border-2 border-ink bg-cream px-3 py-2">
            <p className="font-medium">{p.sample.a}</p>
            {p.sample.cites?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.sample.cites.map((c) => (
                  <span key={c} className="border-2 border-ink bg-retro-salmon px-1.5 text-[11px] font-bold">
                    📎 {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {p.rubric && <Rubric rubric={p.rubric} />}
      {p.highlights && <Highlights items={p.highlights} />}
      </div>
    </article>
  )
}

function HandMusicCard({ className = '' }) {
  const h = projects.handMusic
  return (
    <article
      id="hand-music"
      className={`brutal relative scroll-mt-28 overflow-hidden bg-retro-salmon p-5 sm:p-7 lg:p-6 lg:grid lg:grid-cols-3 lg:gap-6 ${className}`}
    >
      {/* Desktop: intro | gesture key | demo. Phones: one column, gesture key hidden. */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <SectionLabel>{h.kicker}</SectionLabel>
            <h3 className="h-3d mt-4 text-[clamp(2rem,4.4vw,3.2rem)] text-retro-mustard lg:mt-3 lg:text-[2.6rem]">{h.title}</h3>
            <p className="mt-1 font-hand text-3xl leading-none">{h.subtitle} ♪</p>
          </div>
          <Scallop size={92} bumps={14} fill="#8FD3E8" spin className="hidden shrink-0 sm:grid lg:hidden">
            <span className="font-display text-xs leading-tight">PLAY
              <br />ME!</span>
          </Scallop>
        </div>
        <p className="mt-2 max-w-2xl leading-relaxed lg:mt-0">{h.description}</p>
        <Tags items={h.tags} />
        <LinkButtons links={h.links} color="mustard" />
      </div>

      <div className="hidden flex-col gap-4 lg:flex">
        {h.gestures && <GestureKey gestures={h.gestures} />}
        {h.highlights && <Highlights items={h.highlights} />}
      </div>

      <div className="mt-6 flex flex-col gap-4 lg:mt-0">
        <div>
          <p className="font-display text-xs tracking-widest">{h.demoLabel}</p>
          <p className="mt-2 border-l-4 border-ink pl-3 text-sm font-medium leading-snug">{h.demoNote}</p>
        </div>
        <HandMusicPlayground />
      </div>
    </article>
  )
}

export default function Projects({ className = '' }) {
  return (
    <section id="projects" className={`scroll-mt-28 ${className}`} aria-labelledby="projects-title">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 id="projects-title" className="h-3d text-[clamp(2.2rem,6vw,4rem)] text-retro-sky">
          {projects.heading}
        </h2>
        <SectionLabel>THINGS I BUILT FOR FUN &amp; SCIENCE</SectionLabel>
      </div>
      <div className="grid gap-6 md:grid-cols-12">
        <ResearchCard className="md:col-span-12" />
        <ProjectCard p={projects.items[0]} className="md:col-span-12" />
        {projects.items.slice(1).map((p) => (
          <ProjectCard key={p.id} p={p} className="md:col-span-6 lg:col-span-12" />
        ))}
        <HandMusicCard className="md:col-span-12" />
      </div>
    </section>
  )
}
