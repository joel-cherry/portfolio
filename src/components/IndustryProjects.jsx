import { industryProjects } from '../data/content'
import { bg } from '../lib/palette'
import { ImgFallback, LinkButtons, SectionLabel, Tags } from './ui'

function Phone({ src, alt, className = '' }) {
  return (
    <div className={`w-[46%] max-w-[170px] lg:max-w-[min(160px,24vh)] rounded-[26px] border-3 border-ink bg-ink p-1.5 shadow-brutal ${className}`}>
      <div className="relative overflow-hidden rounded-[20px] border-2 border-ink bg-paper">
        <span aria-hidden="true" className="absolute left-1/2 top-1.5 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-ink" />
        <ImgFallback
          src={src}
          alt={alt}
          className="aspect-[9/19] w-full object-cover object-top"
          placeholder={
            <span className="px-2 text-[11px] font-semibold leading-tight">
              <span className="mb-1 block font-display text-base">✱</span>
              add {src}
            </span>
          }
        />
      </div>
    </div>
  )
}

function Card({ p }) {
  const featured = p.featured
  return (
    <article
      className={`brutal relative flex flex-col gap-4 p-4 sm:p-6 ${bg[p.color] || bg.white} ${
        featured ? 'md:col-span-12 lg:grid lg:grid-cols-2 lg:gap-x-8' : 'md:col-span-6'
      }`}
    >
      {/* Featured card on desktop: text left, phones right. Phones: display:contents
          wrapper + `order` keep the original single-column order. */}
      <div className={featured ? 'contents lg:flex lg:flex-col lg:gap-4' : 'contents'}>
        <p className="font-display text-[11px] tracking-wider">{p.label}</p>
        <h3 className={`h-3d text-paper ${featured ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{p.title}</h3>
        <p className="leading-relaxed">{p.description}</p>
        <div className="order-2 lg:order-none">
          <Tags items={p.tags} />
        </div>
        <div className="order-3 mt-auto pt-2 lg:order-none">
          <LinkButtons links={p.links} confidential={p.confidential} />
        </div>
      </div>

      {featured && p.screenshots?.length > 0 && (
        <div className="dots-bg my-2 flex items-end justify-center gap-4 border-3 border-ink bg-cream px-4 pb-6 pt-8 lg:my-0 lg:items-center">
          {p.screenshots.map((s, i) => (
            <Phone key={s} src={s} alt={`${p.title} screenshot ${i + 1}`} className={i % 2 ? 'rotate-3 translate-y-3' : '-rotate-3'} />
          ))}
        </div>
      )}
    </article>
  )
}

export default function IndustryProjects({ className = '' }) {
  return (
    // Desktop: no outer box (like the Projects section), so each card fits on one screen.
    <section
      className={`tile bg-cream p-3 sm:p-7 lg:mt-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${className}`}
      aria-labelledby="industry-title"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 lg:mb-5">
        <h2 id="industry-title" className="h-3d text-[clamp(1.8rem,4.4vw,3rem)] text-retro-red lg:text-[clamp(2.2rem,6vw,4rem)]">
          {industryProjects.heading}
        </h2>
        <SectionLabel>REAL CLIENTS, REAL DATA</SectionLabel>
      </div>
      <div className="grid gap-6 md:grid-cols-12">
        {industryProjects.items.map((p) => (
          <Card key={p.title} p={p} />
        ))}
      </div>
    </section>
  )
}
