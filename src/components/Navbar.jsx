import { useEffect, useState } from 'react'
import { TbMenu2, TbX } from 'react-icons/tb'
import { nav, site } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  // Highlight the link for the section currently in view.
  useEffect(() => {
    const ids = nav.links.map((l) => l.href.slice(1))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-4">
      <nav className="brutal flex items-center justify-between gap-3 bg-paper px-3 py-2.5 sm:px-4" aria-label="Main">
        <a
          href="#home"
          className="brutal-press grid h-11 min-w-11 place-items-center bg-retro-mustard px-2 font-display text-lg"
          aria-label={`${site.name}, back to top`}
        >
          {site.initials}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`border-2 px-3 py-1.5 text-sm font-semibold uppercase tracking-wide transition-colors ${
                  active === l.href
                    ? 'border-ink bg-retro-sky'
                    : 'border-transparent hover:border-ink hover:bg-cream'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={nav.cta.href} className="btn hidden bg-retro-red text-ink sm:inline-flex">
            {nav.cta.label}
          </a>
          <button
            type="button"
            className="brutal-press grid h-11 w-11 place-items-center bg-retro-salmon lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <TbX size={24} strokeWidth={3} /> : <TbMenu2 size={24} strokeWidth={3} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="brutal mt-3 bg-paper p-3 lg:hidden">
          <ul className="grid gap-2">
            {nav.links.map((l, i) => (
              <li key={l.href} className="animate-pop" style={{ animationDelay: `${i * 35}ms` }}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`brutal-press flex items-center justify-between px-4 py-3 font-display text-base ${
                    active === l.href ? 'bg-retro-sky' : 'bg-cream'
                  }`}
                >
                  {l.label}
                  <span aria-hidden="true">✱</span>
                </a>
              </li>
            ))}
            <li className="animate-pop sm:hidden" style={{ animationDelay: `${nav.links.length * 35}ms` }}>
              <a
                href={nav.cta.href}
                onClick={() => setOpen(false)}
                className="btn w-full bg-retro-red py-3 text-base"
              >
                {nav.cta.label}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
