import { useRef, useState } from 'react'
import { skills } from '../data/content'
import { bg } from '../lib/palette'
import { getIcon } from '../lib/icons'

export default function Skills({ className = '' }) {
  const [activeId, setActiveId] = useState(skills.tabs[0].id)
  const tabRefs = useRef([])
  const active = skills.tabs.find((t) => t.id === activeId)

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e, i) => {
    const n = skills.tabs.length
    let next = null
    if (e.key === 'ArrowRight') next = (i + 1) % n
    if (e.key === 'ArrowLeft') next = (i - 1 + n) % n
    if (next !== null) {
      e.preventDefault()
      setActiveId(skills.tabs[next].id)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <section id="skills" className={`tile scroll-mt-28 bg-paper ${className}`} aria-labelledby="skills-title">
      <h2 id="skills-title" className="h-3d text-[clamp(1.8rem,4.4vw,3rem)] text-retro-mustard">
        {skills.heading}
      </h2>

      <div role="tablist" aria-label="Skill categories" className="mt-6 flex flex-wrap gap-3">
        {skills.tabs.map((t, i) => {
          const isActive = t.id === activeId
          return (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${t.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`border-3 border-ink px-3.5 py-2 font-display text-xs uppercase tracking-wide transition-[transform,box-shadow,background-color] duration-150 sm:text-sm ${
                isActive
                  ? `${bg[t.color]} translate-x-[4px] translate-y-[4px] shadow-[1px_1px_0_#111]`
                  : 'bg-cream shadow-brutal hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_#111]'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="dots-bg mt-6 min-h-[168px] border-3 border-ink bg-cream p-4 sm:p-5"
      >
        {/* key forces remount so chips re-animate on tab switch */}
        <ul key={active.id} className="flex flex-wrap gap-3">
          {active.items.map((s, i) => {
            const Icon = getIcon(s.icon)
            return (
              <li
                key={s.name}
                className="animate-pop flex items-center gap-2 border-3 border-ink bg-paper px-3.5 py-2 font-semibold shadow-brutal-sm transition-transform hover:-rotate-2"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <span className={`grid h-7 w-7 place-items-center rounded-full border-2 border-ink ${bg[active.color]}`}>
                  <Icon size={15} aria-hidden="true" />
                </span>
                {s.name}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
