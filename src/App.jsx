import { MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Cursor from './components/ui/Cursor'
import Marquee from './components/ui/Marquee'
import ScrollProgress from './components/ui/ScrollProgress'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Goals from './sections/Goals'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import { useSiteAnimations } from './animations/useSiteAnimations'
import { heroMarquee } from './data/portfolio'

export default function App() {
  useSiteAnimations()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-brand-orange focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Cursor />
      <div className="noise-layer" aria-hidden="true" />

      <Navbar />

      <main id="main-content">
        <Hero />
        <Marquee items={heroMarquee} dark />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Goals />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
