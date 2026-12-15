import { polaroid, site } from '../data/content'
import { ImgFallback, Star } from './ui'

export default function Polaroid({ className = '' }) {
  return (
    <div className={`tile dots-bg grid place-items-center overflow-hidden bg-retro-sky py-10 lg:py-8 ${className}`}>
      <Star className="absolute left-4 top-4 h-8 w-8" fill="#F2D77E" />
      <Star className="absolute bottom-5 right-5 h-6 w-6" fill="#F4A9A0" />

      <figure className="group relative w-[min(100%,250px)] -rotate-[4deg] lg:w-[min(100%,250px,34vh)] border-3 border-ink bg-white p-3 pb-4 shadow-brutal transition-transform duration-300 ease-out hover:rotate-0 hover:scale-[1.02]">
        {/* tape */}
        <span
          aria-hidden="true"
          className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-[3deg] border-2 border-ink/30 bg-retro-mustard/75 shadow-[0_1px_0_rgba(0,0,0,0.15)]"
        />
        <ImgFallback
          src={polaroid.image}
          alt={polaroid.alt}
          className="aspect-[4/5] w-full border-2 border-ink object-cover grayscale-[15%] contrast-[1.05]"
          placeholder={
            <div className="px-3">
              <span className="h-3d block text-5xl text-retro-salmon">{site.initials}</span>
              <span className="mt-2 block text-xs font-semibold">add /public/me.jpeg</span>
            </div>
          }
        />
        <figcaption className="pt-4 text-center font-hand text-2xl leading-tight">{polaroid.caption}</figcaption>
      </figure>
    </div>
  )
}
