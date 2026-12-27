import { Briefcase, Compass, GraduationCap } from 'lucide-react'
import AboutPortrait3D from '../components/ui/AboutPortrait3D'
import SectionHeading from '../components/ui/SectionHeading'
import SocialLinks from '../components/ui/SocialLinks'
import { aboutParagraphs, profile } from '../data/portfolio'

const { university } = profile

const snapshot = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: `${university.degree} · ${university.shortName}`,
    detail: `Pursuing ${university.batch} · Ongoing · ${university.semester}`,
  },
  {
    icon: Briefcase,
    label: 'Leadership',
    value: 'CFO at NovaroX Digital Company',
    detail: `Since ${profile.company.since}`,
  },
  {
    icon: Compass,
    label: 'Direction',
    value: 'Web → AI Engineering',
    detail: 'Long-term vision · Aspiring AI Engineer',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="section-pad section-light relative overflow-hidden"
      aria-label="About Muhammad Aashir"
      data-parallax-scope
    >
      <div
        className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full bg-brand-orange/10 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-brand-orange/[0.07] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4" data-reveal>
            <div className="about-visual">
              <AboutPortrait3D />
              <SocialLinks className="about-social" />
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-6 xl:pl-12">
            <SectionHeading
              label="About"
              title={
                <>
                  Building for the web today.
                  <br />
                  <span className="text-brand-orange">Working toward AI next.</span>
                </>
              }
            />

            <p
              data-reveal
              className="mt-7 max-w-2xl font-display text-[clamp(1.3rem,2vw,1.62rem)] font-medium leading-[1.42] tracking-[-0.025em] text-cloud"
            >
              {aboutParagraphs[0]}
            </p>

            <div className="mt-6 grid gap-x-10 gap-y-4 text-[0.94rem] leading-[1.85] text-slate-600 md:grid-cols-2">
              {aboutParagraphs.slice(1).map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 28)}
                  data-reveal
                  data-reveal-delay={String(0.04 * (index + 1))}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3" data-reveal>
              {snapshot.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="about-snap">
                    <div className="flex items-center gap-2.5">
                      <span className="about-snap-icon" aria-hidden="true">
                        <Icon size={15} strokeWidth={1.9} />
                      </span>
                      <span className="font-mono text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-brand-slate">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.88rem] font-bold leading-snug tracking-[-0.015em] text-cloud">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-[0.74rem] leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
