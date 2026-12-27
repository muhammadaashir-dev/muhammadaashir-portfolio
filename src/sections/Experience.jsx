import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { experienceItems } from '../data/portfolio'

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-pad section-dark relative overflow-hidden"
      aria-label="Professional experience"
    >
      <div
        className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-brand-orange/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 bottom-10 h-80 w-80 rounded-full bg-brand-orange/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            label="Experience"
            className="lg:col-span-7"
            title={
              <>
                From intern to <span className="text-brand-orange">leadership.</span>
              </>
            }
          />

          <div data-reveal data-reveal-delay="0.14" className="lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            <p className="text-[0.97rem] leading-[1.82] text-slate-300">
              I started as an intern and now serve as CFO at NovaroX Digital Company, while taking
              on freelance web development projects alongside my degree.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28" data-reveal>
              <div className="career-orbit" aria-hidden="true">
                <div className="career-orbit-glow" />
                <div className="career-ring career-ring--one" />
                <div className="career-ring career-ring--two" />
                <div className="career-ring career-ring--three" />

                <div className="career-core">
                  <span className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-brand-cream/90">
                    NX
                  </span>
                  <span className="mt-0.5 font-display text-lg font-bold leading-none tracking-[-0.04em] text-white">
                    2026
                  </span>
                </div>

                <span className="career-node career-node--intern">Intern</span>
                <span className="career-node career-node--cfo">CFO at NovaroX Digital Company</span>
                <span className="career-node career-node--freelance">Freelance</span>
              </div>

              <div className="mx-auto mt-8 max-w-xs rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center backdrop-blur-sm">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-slate-400">
                  Professional trajectory
                </p>
                <p className="mt-2 text-[0.88rem] font-semibold text-cloud">
                  Intern <span className="text-brand-orange">→</span> Chief Financial Officer
                </p>
                <p className="mt-1 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-slate-400">
                  NovaroX Digital Company
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-4">
              {experienceItems.map((item, index) => (
                <li key={item.id} data-reveal data-reveal-delay={String(index * 0.08)}>
                  <article className={`exp-card ${item.active ? 'exp-card--active' : ''}`}>
                    <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[0.54rem] uppercase tracking-[0.16em] ${
                          item.active
                            ? 'border border-brand-orange/45 bg-brand-orange/10 text-brand-orange'
                            : 'border border-white/10 bg-white/[0.04] text-slate-300'
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-4 font-display text-[clamp(1.5rem,2.4vw,2.05rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-cloud">
                      {item.role}
                    </h3>

                    <div className="relative z-10 mt-2">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange transition-colors hover:text-brand-ember"
                        >
                          {item.company}
                          <ArrowUpRight
                            size={14}
                            strokeWidth={2}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="text-sm font-semibold text-slate-300">{item.company}</span>
                      )}
                    </div>

                    <p className="relative z-10 mt-4 max-w-xl text-[0.95rem] leading-[1.82] text-slate-300">
                      {item.description}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
