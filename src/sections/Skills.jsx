import { GitBranch, Layers, MonitorSmartphone, Terminal } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import TiltCard from '../components/ui/TiltCard'
import { skillGroups } from '../data/portfolio'

const CUBE_FACES = ['front', 'back', 'right', 'left', 'top', 'bottom']
const GROUP_ICONS = {
  frontend: MonitorSmartphone,
  programming: Terminal,
  cms: Layers,
  tools: GitBranch,
}

function Cube({ labels = ['UI', 'WEB', 'UX', 'CSS', '3D', 'JS'], className = '' }) {
  return (
    <div className={`cube ${className}`} aria-hidden="true">
      {labels.map((label, index) => (
        <span key={`${label}-${index}`} className={`cube-face cube-face--${CUBE_FACES[index]}`}>
          {label}
        </span>
      ))}
    </div>
  )
}

function GroupIcon({ group }) {
  const Icon = GROUP_ICONS[group.id] || Layers
  return (
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.045] text-brand-orange"
      aria-hidden="true"
    >
      <Icon size={16} strokeWidth={1.9} />
    </span>
  )
}

function SkillChip({ skill }) {
  return (
    <div className="skill-chip">
      <span className="skill-chip-glyph" aria-hidden="true">
        {skill.glyph}
      </span>
      <span>
        <span className="block text-[0.8rem] font-bold leading-[1.28] tracking-[-0.015em] text-cloud">
          {skill.name}
        </span>
        <span className="mt-1 block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-slate-400">
          {skill.note}
        </span>
      </span>
    </div>
  )
}

export default function Skills() {
  const [frontend, programming, cms, tools] = skillGroups

  return (
    <section
      id="skills"
      className="section-pad section-light relative overflow-hidden"
      aria-label="Technical skills"
    >
      <div
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-brand-orange/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-orange/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            label="Technical Skills"
            className="lg:col-span-7"
            title={
              <>
                What I use to
                <br />
                <span className="text-brand-orange">build for the web.</span>
              </>
            }
          />

          <div data-reveal data-reveal-delay="0.14" className="lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            <p className="text-[0.97rem] leading-[1.82] text-slate-300">
              A practical front-end toolkit — HTML, CSS, JavaScript and Bootstrap — plus Python
              basics, WordPress and Git for day-to-day work.
            </p>
            <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-brand-slate">
              Capabilities over percentages.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <TiltCard className="skill-card-dark">
              <div className="relative flex h-full min-h-[33rem] flex-col p-7 sm:p-9">
                <div className="cube-stage right-8 top-8 hidden sm:block" aria-hidden="true">
                  <Cube />
                </div>

                <div className="relative z-10 flex items-center gap-3">
                  <GroupIcon group={frontend} />
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-slate-300">
                    {frontend.label}
                  </span>
                </div>

                <h3 className="relative z-10 mt-10 max-w-md font-display text-[clamp(2.1rem,3.7vw,3.15rem)] font-semibold leading-[1.01] tracking-[-0.05em] text-cloud">
                  {frontend.title}
                </h3>
                <p className="relative z-10 mt-5 max-w-md text-[0.95rem] leading-[1.82] text-slate-300">
                  {frontend.description}
                </p>

                <div className="relative z-10 mt-auto grid grid-cols-2 gap-3 pt-10 sm:grid-cols-3 xl:grid-cols-5">
                  {frontend.skills.map((skill) => (
                    <SkillChip key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex-1" data-reveal data-reveal-delay="0.07">
              <TiltCard className="skill-card-panel">
                <div className="relative flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <GroupIcon group={programming} />
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-brand-slate">
                        {programming.label}
                      </span>
                    </div>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-brand-slate">
                      Language
                    </span>
                  </div>

                  <div className="mt-7 flex items-start justify-between gap-5">
                    <div>
                      <h3 className="font-display text-[clamp(2rem,2.7vw,2.55rem)] font-semibold leading-none tracking-[-0.05em] text-cloud">
                        {programming.title}
                      </h3>
                      <p className="mt-3.5 max-w-xs text-[0.93rem] leading-[1.75] text-slate-300">
                        {programming.description}
                      </p>
                    </div>
                    <span
                      className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] font-mono text-sm font-bold text-brand-orange shadow-[0_18px_34px_-18px_rgba(0,0,0,0.9)]"
                      aria-hidden="true"
                    >
                      Py
                    </span>
                  </div>

                  <div className="code-block mt-6" aria-hidden="true">
                    <span className="code-keyword">def</span>{' '}
                    <span className="text-cloud">build</span>(idea):
                    <br />
                    &nbsp;&nbsp;<span className="code-keyword">return</span>{' '}
                    <span className="code-string">learn(idea) + ship(idea)</span>
                  </div>
                </div>
              </TiltCard>
            </div>

            <div className="flex-1" data-reveal data-reveal-delay="0.13">
              <TiltCard className="skill-card-panel">
                <div className="relative flex h-full flex-col overflow-hidden p-7 sm:p-8">
                  <span
                    className="pointer-events-none absolute -bottom-9 -right-2 select-none font-display text-[10rem] font-bold leading-none tracking-[-0.08em] text-white/[0.045]"
                    aria-hidden="true"
                  >
                    W
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <GroupIcon group={cms} />
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-brand-slate">
                        {cms.label}
                      </span>
                    </div>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-brand-slate">
                      Platform
                    </span>
                  </div>

                  <div className="relative z-10 mt-7 flex items-start justify-between gap-5">
                    <div>
                      <h3 className="font-display text-[clamp(2rem,2.7vw,2.55rem)] font-semibold leading-none tracking-[-0.05em] text-cloud">
                        {cms.title}
                      </h3>
                      <p className="mt-3.5 max-w-sm text-[0.93rem] leading-[1.75] text-slate-300">
                        {cms.description}
                      </p>
                    </div>
                    <span
                      className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-brand-orange/35 bg-brand-orange/15 font-display text-2xl font-bold text-brand-orange"
                      aria-hidden="true"
                    >
                      W
                    </span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          <div className="lg:col-span-12" data-reveal>
            <TiltCard className="skill-card-dark" maxTilt={3}>
              <div className="relative p-7 sm:p-8 lg:px-10 lg:py-9">
                <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-3">
                      <GroupIcon group={tools} />
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-slate-300">
                        {tools.label}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[clamp(1.9rem,3vw,2.65rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-cloud">
                      {tools.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-[0.95rem] leading-[1.8] text-slate-300">
                      {tools.description}
                    </p>
                  </div>

                  <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:max-w-[24rem]">
                    {tools.skills.map((skill) => (
                      <SkillChip key={skill.name} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
