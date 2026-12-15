import { useState } from 'react'
import { bg } from '../lib/palette'

/** Chunky brutalist button. Renders an <a> when given href. */
export function Btn({ href, color = 'white', className = '', children, external, ...rest }) {
  const cls = `btn ${bg[color] || bg.white} ${className}`
  if (href) {
    const ext = external ?? /^https?:\/\//.test(href)
    return (
      <a href={href} className={cls} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}

export function Tags({ items, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  )
}

export function SectionLabel({ children, className = '' }) {
  return <span className={`label-pill ${className}`}>✱ {children}</span>
}

/** Renders link buttons; falls back to a confidential stamp when no link has a URL. */
export function LinkButtons({ links = [], confidential, color = 'white' }) {
  const live = links.filter((l) => l.url)
  if (!live.length) {
    return confidential ? (
      <span className="stamp whitespace-nowrap bg-paper/60 px-2 text-[9.5px] tracking-normal min-[400px]:px-3 min-[400px]:text-xs min-[400px]:tracking-wider md:max-lg:px-2 md:max-lg:text-[9.5px] md:max-lg:tracking-normal">
        {confidential}
      </span>
    ) : null
  }
  return (
    <div className="flex flex-wrap gap-3">
      {live.map((l) => (
        <Btn key={l.label} href={l.url} color={color}>
          {l.label}
        </Btn>
      ))}
    </div>
  )
}

/** Scalloped / wavy-edged badge shape (SVG) with text in the middle. */
export function Scallop({ size = 120, bumps = 16, fill = '#F2D77E', className = '', children, spin = false }) {
  const R = 44
  const bump = 7
  let d = ''
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2
    const x = 50 + R * Math.cos(a)
    const y = 50 + R * Math.sin(a)
    if (i === 0) {
      d += `M${x.toFixed(2)},${y.toFixed(2)}`
    } else {
      const am = ((i - 0.5) / bumps) * Math.PI * 2
      const cx = 50 + (R + bump * 2) * Math.cos(am)
      const cy = 50 + (R + bump * 2) * Math.sin(am)
      d += ` Q${cx.toFixed(2)},${cy.toFixed(2)} ${x.toFixed(2)},${y.toFixed(2)}`
    }
  }
  d += 'Z'
  return (
    <div
      className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} grid place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="-4 -4 112 112" className={`absolute inset-0 h-full w-full ${spin ? 'animate-spinslow' : ''}`} aria-hidden="true">
        <path d={d} transform="translate(4 4)" fill="#111" />
        <path d={d} fill={fill} stroke="#111" strokeWidth="3" />
      </svg>
      <div className="relative z-10 px-3 text-center">{children}</div>
    </div>
  )
}

/** Image that swaps to a labelled placeholder if the file isn't there yet. */
export function ImgFallback({ src, alt, className = '', placeholder }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div className={`grid place-items-center grid-bg bg-paper text-center ${className}`} role="img" aria-label={alt}>
        {placeholder}
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} loading="lazy" />
}

export function Star({ className = '', fill = '#F2D77E' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.5l2.6 7.2 7.6.3-6 4.7 2.1 7.3L12 16.8 5.7 21l2.1-7.3-6-4.7 7.6-.3z"
        fill={fill}
        stroke="#111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
