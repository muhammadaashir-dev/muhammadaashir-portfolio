import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import ProfileFrame from '../components/ui/ProfileFrame'
import { profile } from '../data/portfolio'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.085, delayChildren: 0.08 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

function StarGlyph({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 0c.7 7.2 4.8 11.3 12 12-7.2.7-11.3 4.8-12 12-.7-7.2-4.8-11.3-12-12C7.2 11.3 11.3 7.2 12 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-44 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="container-shell hero-content">
        <div className="grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6">
          <motion.div
            className="relative z-10 min-w-0 max-w-[46rem]"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-[0.64rem] uppercase tracking-[0.28em] text-brand-orange"
            >
              {profile.university.degree} · {profile.university.shortName}
            </motion.p>

            <motion.h1 variants={fadeUp} className="hero-name mt-3">
              <span className="block">Muhammad</span>
              <span className="hero-name-accent">
                Aashir.
                <StarGlyph className="hero-name-star" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-slate-200 sm:text-[0.68rem]"
            >
              <span>Web Developer</span>
              <span className="hero-role-divider" aria-hidden="true" />
              <span>Computer Science Student</span>
              <span className="hero-role-divider" aria-hidden="true" />
              <span className="text-brand-orange">CFO at NovaroX Digital Company</span>
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-balance mt-7 max-w-[40rem] font-display text-[clamp(1.55rem,2.55vw,2.35rem)] font-medium leading-[1.17] tracking-[-0.035em] text-cloud"
            >
              I build <span className="text-slate-300">responsive websites</span> and study{' '}
              <span className="text-brand-orange">how machines learn.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[37rem] text-[0.97rem] leading-[1.82] text-slate-300 sm:text-[1.01rem]"
            >
              {profile.description}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn btn-primary">
                View Projects
                <ArrowDown size={17} strokeWidth={2} className="btn-icon btn-icon-down" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-ghost-light">
                Get in Touch
                <ArrowUpRight size={17} strokeWidth={2} className="btn-icon" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.dl variants={fadeUp} className="hero-metrics mt-10 max-w-[42rem]">
              <div className="hero-metric flex flex-col-reverse">
                <dt className="hero-metric-label">Since January 1, 2026</dt>
                <dd className="hero-metric-value hero-metric-value--long">CFO at NovaroX Digital Company</dd>
              </div>
              <div className="hero-metric flex flex-col-reverse">
                <dt className="hero-metric-label">Career goal</dt>
                <dd className="hero-metric-value">AI Engineer</dd>
              </div>
            </motion.dl>
          </motion.div>

          <div className="relative z-10 min-w-0">
            <ProfileFrame />
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue hidden xl:flex" aria-label="Scroll to the about section">
        <span>Scroll down</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  )
}
