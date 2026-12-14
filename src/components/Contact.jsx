import { useState } from 'react'
import { TbArrowUpRight, TbBrandGithub, TbBrandLinkedin, TbCheck, TbCopy, TbDownload, TbMail, TbMapPin, TbPhone } from 'react-icons/tb'
import { contact, site, socials } from '../data/content'
import { Star } from './ui'

export default function Contact({ className = '' }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${socials.email}`
    }
  }

  const rows = [
    socials.phone && { href: `tel:${socials.phone.replace(/\s/g, '')}`, label: socials.phone, Icon: TbPhone, color: 'bg-retro-mustard' },
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn', Icon: TbBrandLinkedin, color: 'bg-retro-sky' },
    socials.github && { href: socials.github, label: 'GitHub', Icon: TbBrandGithub, color: 'bg-paper' },
    site.resumeUrl && { href: site.resumeUrl, label: 'Download résumé', Icon: TbDownload, color: 'bg-retro-salmon' },
  ].filter(Boolean)

  return (
    <section id="contact" className={`tile scroll-mt-28 overflow-hidden bg-retro-red ${className}`} aria-labelledby="contact-title">
      <Star className="absolute right-6 top-6 hidden h-12 w-12 animate-wiggle sm:block" fill="#F2D77E" />
      <Star className="absolute left-[60%] top-12 hidden h-8 w-8 lg:block" fill="#8FD3E8" />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 id="contact-title" className="h-3d text-[clamp(3rem,11vw,7.5rem)] text-paper">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed">{contact.blurb}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <a
              href={`mailto:${socials.email}`}
              className="brutal-press flex min-w-0 flex-1 items-center gap-3 bg-paper px-4 py-4"
            >
              <TbMail size={28} className="shrink-0" aria-hidden="true" />
              <span className="truncate font-display text-[clamp(0.95rem,2.6vw,1.5rem)]">{socials.email}</span>
            </a>
            <button type="button" onClick={copyEmail} className="btn bg-retro-mustard px-5 py-4" aria-live="polite">
              {copied ? <TbCheck size={20} aria-hidden="true" /> : <TbCopy size={20} aria-hidden="true" />}
              {copied ? 'COPIED!' : contact.emailCta}
            </button>
          </div>
        </div>

        <ul className="grid gap-3">
          {rows.map(({ href, label, Icon, color }) => (
            <li key={label}>
              <a
                href={href}
                className={`brutal-press flex items-center justify-between gap-3 px-4 py-3 font-semibold ${color}`}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="flex items-center gap-3">
                  <Icon size={22} aria-hidden="true" />
                  {label}
                </span>
                <TbArrowUpRight size={20} aria-hidden="true" />
              </a>
            </li>
          ))}
          {socials.location && (
            <li className="flex items-center gap-3 border-3 border-dashed border-ink px-4 py-3 font-semibold">
              <TbMapPin size={22} aria-hidden="true" />
              {socials.location}
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
