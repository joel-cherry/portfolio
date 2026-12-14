import { about } from '../data/content'

export default function About({ className = '' }) {
  return (
    <section id="about" className={`tile scroll-mt-28 bg-retro-mustard ${className}`}>
      <h2 className="h-3d text-3xl text-paper">{about.heading}</h2>
      <p className="mt-3 font-medium leading-relaxed">{about.blurb}</p>
      <dl className="mt-5 grid gap-2.5">
        {about.facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-0.5 border-t-2 border-dashed border-ink pt-2.5 sm:flex-row sm:gap-3">
            <dt className="w-24 shrink-0 font-display text-xs uppercase leading-5">{f.label}</dt>
            <dd className="text-sm font-semibold leading-5">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
