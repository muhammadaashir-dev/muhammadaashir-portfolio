import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, profile } from '../../data/portfolio'
import { useActiveSection } from '../../hooks/useActiveSection'

const sectionIds = navItems.map((item) => item.id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header className={`site-header ${scrolled || open ? 'is-scrolled' : ''}`}>
        <div className="container-shell">
          <div className="nav-shell">
            <a
              href="#home"
              className="brand flex items-center gap-3"
              aria-label="Muhammad Aashir — back to top"
              onClick={() => setOpen(false)}
            >
              <span className="brand-mark brand-mark--photo" aria-hidden="true">
                <img
                  src={profile.avatar}
                  alt=""
                  width="256"
                  height="256"
                  decoding="async"
                  draggable="false"
                />
              </span>
              <span className="hidden leading-none sm:block">
                <span className="block font-display text-[0.92rem] font-semibold tracking-[-0.025em] text-white">
                  Muhammad Aashir
                </span>
                <span className="mt-1.5 block font-mono text-[0.52rem] uppercase tracking-[0.22em] text-slate-400">
                  CFO at NovaroX Digital Company
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="btn btn-primary !min-h-[2.5rem] !px-4 !text-[0.8rem]"
              >
                Let&apos;s talk
                <ArrowUpRight size={15} strokeWidth={2} className="btn-icon" aria-hidden="true" />
              </a>

              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-brand-orange/60 hover:bg-brand-orange/10 lg:hidden"
                aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu lg:hidden"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container-shell flex flex-1 flex-col pb-10 pt-28">
              <p className="eyebrow mb-5 text-brand-orange">
                <span className="eyebrow-line" aria-hidden="true" />
                Navigate
              </p>

              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`mobile-menu-link ${active === item.id ? 'is-active' : ''}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    initial={{ opacity: 0, x: -22 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 * index + 0.08,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mt-auto pt-10"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-slate-400">
                  Direct line
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 block break-all font-display text-xl font-semibold tracking-[-0.03em] text-white"
                >
                  {profile.email}
                </a>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost-light !min-h-[2.7rem] !px-4 !text-[0.78rem]"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost-light !min-h-[2.7rem] !px-4 !text-[0.78rem]"
                  >
                    GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-5 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-slate-500">
                  Web Developer · CFO at NovaroX Digital Company
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
