import { status } from '../data/content'
import { Scallop } from './ui'

export default function Status({ className = '' }) {
  return (
    <aside className={`tile flex flex-col bg-retro-red ${className}`} aria-labelledby="status-title">
      <div className="flex items-start justify-between gap-3">
        <h2 id="status-title" className="h-3d text-2xl text-paper sm:text-3xl">
          {status.heading}
        </h2>
        <Scallop size={64} bumps={12} fill="#F2D77E" spin className="-mr-2 -mt-2 shrink-0">
          <span className="font-display text-lg">✱</span>
        </Scallop>
      </div>
      <ul className="mt-4 grid flex-1 content-start gap-3">
        {status.items.map((s) => (
          <li key={s.label} className="border-3 border-ink bg-paper p-3 shadow-brutal-sm">
            <p className="font-display text-[11px] uppercase tracking-wider text-retro-red">{s.label}</p>
            <p className="mt-1 font-semibold leading-snug">{s.value}</p>
          </li>
        ))}
      </ul>
    </aside>
  )
}
