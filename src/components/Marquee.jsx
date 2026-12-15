import { marquee } from '../data/content'

function Strip({ className, itemClass }) {
  // Duplicated once so the -50% translate loops seamlessly.
  const row = [...marquee, ...marquee, ...marquee]
  return (
    <div className={`overflow-hidden border-y-3 border-ink ${className}`}>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {row.map((item, i) => (
              <li key={i} className={`flex items-center whitespace-nowrap font-display ${itemClass}`}>
                <span className="px-4 text-retro-red">✱</span>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative my-4 overflow-x-clip py-6" role="marquee" aria-label={marquee.join(', ')}>
      <Strip
        className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[1.5deg] bg-retro-mustard py-2 opacity-90"
        itemClass="text-lg text-ink/70 sm:text-xl"
      />
      <Strip className="relative -mx-[5%] -rotate-[1.5deg] bg-ink py-3 shadow-brutal" itemClass="text-xl text-cream sm:text-2xl" />
    </div>
  )
}
