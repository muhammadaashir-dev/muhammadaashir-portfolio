import { lazy, Suspense } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import ProjectCard from '../components/ui/ProjectCard'
import SceneBoundary from '../components/ui/SceneBoundary'
import SectionHeading from '../components/ui/SectionHeading'
import { profile, projects } from '../data/portfolio'
import { useLazyScene } from '../hooks/useEnvironment'

const ProjectOrbScene = lazy(() => import('../components/three/ProjectOrbScene'))

const expectations = [
  'A live demo where possible',
  'Source code when it can be shared',
  'Added here as each project ships',
]

function OrbFallback() {
  return (
    <div className="project-orb-fallback" aria-hidden="true">
      <div className="project-orb-fallback-core" />
    </div>
  )
}

export default function Projects() {
  const hasProjects = projects.length > 0
  const { ref: orbRef, ready, active } = useLazyScene({ rootMargin: '260px', delay: 160 })

  return (
    <section
      id="projects"
      className="section-pad section-light relative overflow-hidden"
      aria-label="Projects"
    >
      <div
        className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-brand-orange/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            label="Projects"
            className="lg:col-span-7"
            title={
              hasProjects ? (
                <>
                  Selected work,
                  <br />
                  <span className="text-brand-orange">built with purpose.</span>
                </>
              ) : (
                <>
                  Work in progress.
                  <br />
                  <span className="text-brand-orange">Published when ready.</span>
                </>
              )
            }
          />

          <div data-reveal data-reveal-delay="0.14" className="lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            <p className="text-[0.97rem] leading-[1.82] text-slate-300">
              {hasProjects
                ? 'A collection of projects I have designed and developed, with the stack behind each one and links to try the work.'
                : "I'm finishing my first public projects right now. Once they're live, each one will be listed here with what it does and how it was built."}
            </p>
          </div>
        </div>

        {hasProjects ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <div key={project.title} data-reveal data-reveal-delay={String(index * 0.06)}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-panel shadow-[0_42px_90px_-42px_rgba(0,0,0,0.9)]"
            data-reveal
          >
            <div className="grid lg:grid-cols-12">
              <div
                ref={orbRef}
                className="project-stage relative min-h-[25rem] lg:col-span-7 lg:min-h-[35rem]"
                aria-hidden="true"
              >
                {ready ? (
                  <div className="project-orb-canvas">
                    <SceneBoundary fallback={<OrbFallback />}>
                      <Suspense fallback={<OrbFallback />}>
                        <ProjectOrbScene active={active} />
                      </Suspense>
                    </SceneBoundary>
                  </div>
                ) : (
                  <OrbFallback />
                )}
              </div>

              <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-5 lg:p-11 xl:p-14">
                <div>
                  <p className="eyebrow text-brand-slate">
                    <span className="eyebrow-line" aria-hidden="true" />
                    Currently building
                  </p>

                  <h3 className="text-balance mt-5 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-cloud">
                    No filler.
                    <span className="block text-brand-orange">Only finished work.</span>
                  </h3>

                  <p className="mt-5 text-[0.97rem] leading-[1.82] text-slate-300">
                    New projects are being built right now. Each one will appear here once it is
                    finished — what it does, the tools behind it, and a live link or source code
                    where I can share it.
                  </p>

                  <ul className="mt-7 space-y-3.5">
                    {expectations.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.9rem] font-medium text-slate-300"
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-brand-orange/50 bg-brand-orange/10 text-brand-orange">
                          <Check size={11} strokeWidth={2.4} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={profile.links.githubRepos}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ink w-full sm:w-auto"
                  >
                    Browse GitHub
                    <ArrowUpRight size={16} strokeWidth={2} className="btn-icon" aria-hidden="true" />
                  </a>
                  <a href="#contact" className="btn btn-ghost-dark w-full sm:w-auto">
                    Send a message
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
