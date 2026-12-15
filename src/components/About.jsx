import { about } from '../data/content'

export default function About({ className = '' }) {
  return (
    <section id="about" className={`tile scroll-mt-28 bg-retro-mustard lg:p-5 ${className}`}>
      <h2 className="h-3d text-3xl text-paper">{about.heading}</h2>
      <p className="mt-3 font-medium leading-relaxed lg:mt-2 lg:text-[15px] lg:leading-snug">{about.blurb}</p>
      <dl className="mt-5 grid gap-2.5 lg:mt-4 lg:gap-2">
        {about.facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-0.5 border-t-2 border-dashed border-ink pt-2.5 sm:flex-row sm:gap-3 lg:flex-col lg:gap-0 lg:pt-2">
            <dt className="w-24 shrink-0 font-display text-xs uppercase leading-5">{f.label}</dt>
            <dd className="text-sm font-semibold leading-5">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
