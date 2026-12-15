import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Polaroid from './components/Polaroid'
import About from './components/About'
import Marquee from './components/Marquee'
import Experience from './components/Experience'
import IndustryProjects from './components/IndustryProjects'
import Skills from './components/Skills'
import Status from './components/Status'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { footer } from './data/content'

export default function App() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />

      <main>
        {/* Bento: hero + polaroid + about */}
        {/* On laptops/desktops the three cards sit in one row so they fit on the first screen. */}
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 pb-10 pt-8 md:grid-cols-12 lg:gap-5 lg:pt-5">
          <Hero className="md:col-span-12 lg:col-span-6" />
          <Polaroid className="md:col-span-6 lg:col-span-3" />
          <About className="md:col-span-6 lg:col-span-3" />
        </div>

        <Marquee />

        <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10">
          <div className="grid gap-6 md:grid-cols-12">
            <Experience className="md:col-span-12" />
            <IndustryProjects className="md:col-span-12" />
            <Skills className="md:col-span-12 lg:col-span-8" />
            <Status className="md:col-span-12 lg:col-span-4" />
            <Projects className="mt-6 md:col-span-12" />
            <Contact className="mt-6 md:col-span-12" />
          </div>
        </div>
      </main>

      <footer className="border-t-3 border-ink bg-ink px-4 py-6 text-center font-display text-xs tracking-wider text-cream">
        {footer.text}
      </footer>
    </>
  )
}
