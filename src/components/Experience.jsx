import { experience as x } from '../data/content'
import { SectionLabel, Tags } from './ui'

/** Retro ticket stub / ID badge. */
export default function Experience({ className = '' }) {
  return (
    <section id="experience" className={`scroll-mt-28 ${className}`} aria-labelledby="exp-title">
      <div className="brutal relative flex flex-col overflow-hidden bg-paper md:flex-row md:overflow-visible">
        {/* Main ticket body */}
        <div className="flex-1 p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <SectionLabel>{x.label}</SectionLabel>
            <span className="font-display text-xs tracking-widest text-ink/60">NO. 001 ✱ ADMIT ONE</span>
          </div>

          <h2 id="exp-title" className="h-3d mt-5 text-[clamp(1.9rem,4.6vw,3.2rem)] text-retro-sky">
            {x.role}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full border-3 border-ink bg-retro-mustard px-4 py-1 font-display text-sm">
              {x.company}
            </span>
            <span className="text-sm font-semibold">{x.location}</span>
          </div>

          <ul className="mt-6 grid gap-4 lg:mt-5 lg:grid-cols-2">
            {x.highlights.map((h, i) => (
              <li key={h.title} className="border-3 border-ink bg-cream p-4">
                <p className="flex items-center gap-2 font-display text-sm">
                  <span className="grid h-7 w-7 shrink-0 place-items-center border-2 border-ink bg-retro-salmon text-xs">
                    0{i + 1}
                  </span>
                  {h.title}
                </p>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{h.text}</p>
              </li>
            ))}
          </ul>

          <Tags items={x.tags} className="mt-6" />
        </div>

        {/* Perforation + stub */}
        <div className="relative border-t-3 border-dashed border-ink bg-retro-salmon md:w-72 md:border-l-3 md:border-t-0 lg:w-64">
          {/* punched notches (desktop) */}
          <span aria-hidden="true" className="absolute -left-[17px] -top-[17px] hidden h-8 w-8 rounded-full border-3 border-ink bg-cream md:block" style={{ clipPath: 'inset(50% 0 0 0)' }} />
          <span aria-hidden="true" className="absolute -bottom-[17px] -left-[17px] hidden h-8 w-8 rounded-full border-3 border-ink bg-cream md:block" style={{ clipPath: 'inset(0 0 50% 0)' }} />

          <div className="flex h-full flex-col gap-5 p-5 sm:p-7">
            <div>
              <p className="font-display text-xs tracking-widest">DURATION</p>
              <p className="mt-1 font-display text-lg">{x.duration}</p>
            </div>

            <div className="border-3 border-ink bg-paper p-4 shadow-brutal-sm">
              <p className="h-3d text-5xl text-retro-red">{x.stat.value}</p>
              <p className="mt-1 font-display text-sm uppercase">{x.stat.label}</p>
              <p className="mt-2 text-sm leading-snug">{x.stat.detail}</p>
            </div>

            <div className="mt-auto space-y-5">
              <span className="stamp bg-paper/50">{x.confidential}</span>
              <div>
                <div className="barcode h-12 w-full" aria-hidden="true" />
                <p className="mt-1 text-center font-mono text-[10px] tracking-[0.35em]">BFL-AI-2026-INTERN</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
