import { lazy, Suspense } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SceneBoundary from '../components/ui/SceneBoundary'
import SectionHeading from '../components/ui/SectionHeading'
import { goals } from '../data/portfolio'
import { useLazyScene } from '../hooks/useEnvironment'

const VisionScene = lazy(() => import('../components/three/VisionScene'))

function VisionFallback() {
  return (
    <div className="vision-fallback" aria-hidden="true">
      <div className="vision-fallback-core" />
    </div>
  )
}

export default function Goals() {
  const { ref: sceneRef, ready, active } = useLazyScene({
    rootMargin: '280px',
    delay: 200,
  })

  return (
    <section
      id="goals"
      className="section-pad section-dark relative overflow-hidden"
      aria-label="Career vision"
      data-parallax-scope
    >
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-brand-orange/10 blur-[130px]"
        data-parallax="0.08"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <SectionHeading
          label="Career Vision"
          className="max-w-5xl"
          title={
            <>
              What I&apos;m
              <br />
              <span className="text-brand-orange">working toward.</span>
            </>
          }
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p
              data-reveal
              className="max-w-2xl text-[1.02rem] leading-[1.88] text-slate-300 sm:text-[1.06rem]"
            >
              My main goal is to become an{' '}
              <strong className="font-bold text-cloud">AI Engineer</strong> — not only to use
              intelligent systems, but to understand how they are designed and trained, and to build
              them myself. That means learning the maths and Python behind machine learning and
              applying it to real problems.
            </p>

            <p data-reveal data-reveal-delay="0.06" className="mt-5 max-w-2xl text-[0.98rem] leading-[1.88] text-slate-400">
              For now the plan is straightforward: finish my degree at IUB, keep building for the
              web, and stay a student of what&apos;s emerging next.
            </p>

            <div className="mt-10">
              <div className="border-b border-white/10 pb-4">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-slate-400">
                  What I&apos;m exploring
                </span>
              </div>

              <div>
                {goals.map((goal, index) => (
                  <div
                    key={goal.title}
                    className="goal-row group"
                    data-reveal
                    data-reveal-delay={String(index * 0.045)}
                  >
                    <div>
                      <h3 className="font-display text-[1.06rem] font-semibold tracking-[-0.025em] text-cloud">
                        {goal.title}
                      </h3>
                      <p className="mt-1.5 text-[0.84rem] leading-relaxed text-slate-400">
                        {goal.text}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.8}
                      className="mt-1.5 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-orange"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="order-first lg:order-none lg:col-span-5" data-reveal data-reveal-delay="0.1">
            <div className="lg:sticky lg:top-28">
              <div ref={sceneRef} className="vision-stage">
                {!ready && <VisionFallback />}

                {ready && (
                  <div className="vision-canvas" aria-hidden="true">
                    <SceneBoundary fallback={<VisionFallback />}>
                      <Suspense fallback={<VisionFallback />}>
                        <VisionScene active={active} />
                      </Suspense>
                    </SceneBoundary>
                  </div>
                )}

                <span className="vision-corner vision-corner--tl" aria-hidden="true" />
                <span className="vision-corner vision-corner--tr" aria-hidden="true" />
                <span className="vision-corner vision-corner--bl" aria-hidden="true" />
                <span className="vision-corner vision-corner--br" aria-hidden="true" />

                <div className="vision-hud vision-hud--tl">
                  <strong>Neural core</strong>
                  Always learning
                </div>
                <div className="vision-hud vision-hud--br">
                  <strong>Aspiring AI Engineer</strong>
                  Long-term vision
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
