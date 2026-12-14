import { useState } from 'react'
import { TbPlayerPlayFilled } from 'react-icons/tb'
import { projects } from '../data/content'
import { bg } from '../lib/palette'
import { LinkButtons, Scallop, SectionLabel, Tags } from './ui'
import HandMusicPlayground from './HandMusicPlayground'

function ResearchCard({ className = '' }) {
  const r = projects.research
  return (
    <article className={`brutal lined-paper relative flex flex-col gap-4 overflow-hidden p-5 pl-14 sm:p-7 sm:pl-16 ${className}`}>
      {/* folded corner */}
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-10 w-10 border-b-3 border-l-3 border-ink bg-retro-mustard"
        style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
      />
      <span aria-hidden="true" className="absolute right-0 top-0 h-10 w-10 bg-cream" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }} />

      <p className="font-display text-xs tracking-widest">{r.kicker}</p>
      <h3 className="font-display text-2xl leading-tight">{r.title}</h3>
      <p className="text-sm font-semibold">
        {r.authors}
        <br />
        <span className="italic">{r.venue}</span>, {r.year}
      </p>
      <p className="leading-relaxed">{r.abstract}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-2">
        <LinkButtons links={[r.link]} color="mustard" />
        <span className="stamp rotate-[-10deg] text-sm">{r.stamp}</span>
      </div>
    </article>
  )
}

function ProjectCard({ p, className = '' }) {
  return (
    <article className={`brutal relative flex flex-col gap-4 p-5 sm:p-7 ${bg[p.color]} ${className}`}>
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

      {p.sample && (
        <div className="grid gap-2 border-3 border-ink bg-paper p-3 text-sm" aria-label="Example conversation">
          <p className="ml-auto max-w-[85%] border-2 border-ink bg-retro-mustard px-3 py-2 font-medium">{p.sample.q}</p>
          <div className="max-w-[90%] border-2 border-ink bg-cream px-3 py-2">
            <p className="font-medium">{p.sample.a}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.sample.cites.map((c) => (
                <span key={c} className="border-2 border-ink bg-retro-salmon px-1.5 text-[11px] font-bold">
                  📎 {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <Tags items={p.tags} />
      <div className="mt-auto pt-2">
        <LinkButtons links={p.links} color="white" />
      </div>
    </article>
  )
}

function DemoVideo({ src }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="grid-bg grid aspect-video place-items-center border-3 border-ink bg-paper text-center">
        <div>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border-3 border-ink bg-retro-mustard shadow-brutal-sm">
            <TbPlayerPlayFilled size={22} aria-hidden="true" />
          </span>
          <p className="mt-3 px-3 text-sm font-semibold">demo video goes here: add {src}</p>
        </div>
      </div>
    )
  }
  return (
    <video
      src={src}
      className="aspect-video w-full border-3 border-ink bg-ink object-cover"
      autoPlay
      muted
      loop
      playsInline
      onError={() => setFailed(true)}
    />
  )
}

function HandMusicCard({ className = '' }) {
  const h = projects.handMusic
  return (
    <article className={`brutal relative overflow-hidden bg-retro-salmon p-5 sm:p-7 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <SectionLabel>{h.kicker}</SectionLabel>
          <h3 className="h-3d mt-4 text-[clamp(2rem,4.4vw,3.2rem)] text-retro-mustard">{h.title}</h3>
          <p className="mt-1 font-hand text-3xl leading-none">{h.subtitle} ♪</p>
        </div>
        <Scallop size={92} bumps={14} fill="#8FD3E8" spin className="hidden shrink-0 sm:grid">
          <span className="font-display text-xs leading-tight">PLAY
            <br />ME!</span>
        </Scallop>
      </div>

      <p className="mt-4 max-w-2xl leading-relaxed">{h.description}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="font-display text-xs tracking-widest">THE ORIGINAL (PYTHON)</p>
          <DemoVideo src={h.video} />
          <Tags items={h.tags} />
          <LinkButtons links={h.links} color="mustard" />
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-display text-xs tracking-widest">TRY IT HERE (BROWSER)</p>
          <HandMusicPlayground />
        </div>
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
        <ResearchCard className="md:col-span-5" />
        <ProjectCard p={projects.items[0]} className="md:col-span-7" />
        {projects.items.slice(1).map((p) => (
          <ProjectCard key={p.id} p={p} className="md:col-span-12 lg:col-span-4" />
        ))}
        <HandMusicCard className="md:col-span-12 lg:col-span-8" />
      </div>
    </section>
  )
}
