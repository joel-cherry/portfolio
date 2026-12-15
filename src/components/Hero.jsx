import { TbBrandGithub, TbBrandLinkedin, TbMail } from 'react-icons/tb'
import { hero, socials } from '../data/content'
import { text } from '../lib/palette'
import { Scallop, Star } from './ui'

/** Short haptic tap. Works where the Vibration API exists (Android browsers); a no-op elsewhere. */
function buzz() {
  try {
    navigator.vibrate?.([15, 40, 25])
  } catch {
    /* ignore: some browsers throw when vibration is blocked */
  }
}

export default function Hero({ className = '' }) {
  const iconLinks = [
    socials.github && { href: socials.github, label: 'GitHub', Icon: TbBrandGithub, color: 'bg-paper' },
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn', Icon: TbBrandLinkedin, color: 'bg-retro-sky' },
    socials.email && { href: `mailto:${socials.email}`, label: 'Email', Icon: TbMail, color: 'bg-retro-salmon' },
  ].filter(Boolean)

  return (
    <section id="home" className={`tile scroll-mt-28 grid-bg flex flex-col justify-center gap-10 overflow-hidden bg-paper lg:gap-5 lg:py-6 ${className}`}>
      <Scallop
        size={118}
        fill="#F4A9A0"
        spin
        className="absolute right-5 top-5 hidden rotate-12 sm:grid"
      >
        <span className="block font-display text-sm leading-tight">{hero.burst}</span>
      </Scallop>
      <Star className="absolute bottom-6 right-8 hidden h-10 w-10 animate-wiggle md:block" fill="#8FD3E8" />

      <div>
        <p className="h-3d-sm mb-4 inline-block lg:mb-3 -rotate-1 border-3 border-ink bg-retro-mustard px-3 py-1.5 text-base sm:text-lg">
          {hero.hello} <span aria-hidden="true">👋</span>
        </p>
        <h1 className="h-3d flex flex-wrap gap-x-4 gap-y-1 text-[clamp(2.2rem,10vw,2.9rem)] sm:text-[clamp(2.2rem,6.4vw,5.4rem)] lg:text-[clamp(2.2rem,min(5.2vw,9.5vh),4.6rem)]">
          {hero.titleWords.map((w, i) => (
            <span key={i} className={text[w.color] || text.ink}>
              {w.text}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed sm:text-xl lg:mt-4 lg:text-lg">{hero.intro}</p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 border-3 border-ink bg-retro-red px-3 py-2 font-display text-sm shadow-brutal-sm">
          <span className="relative flex h-3 w-3" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cream opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-ink bg-cream" />
          </span>
          {hero.badge}
        </span>
        <ul className="flex gap-3">
          {iconLinks.map(({ href, label, Icon, color }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                className={`brutal-press grid h-12 w-12 place-items-center ${color}`}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={24} strokeWidth={2.2} />
              </a>
            </li>
          ))}
        </ul>
        {hero.funCta && (
          <a href={hero.funCta.href} onClick={buzz} className="btn bg-retro-mustard">
            <span className="inline-block animate-wiggle text-lg leading-none" aria-hidden="true">
              🎹
            </span>
            {hero.funCta.label}
          </a>
        )}
      </div>
    </section>
  )
}
