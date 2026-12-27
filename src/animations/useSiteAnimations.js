import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSiteAnimations() {
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        const delay = Number.parseFloat(element.dataset.revealDelay || '0')
        gsap.fromTo(
          element,
          { y: 44, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })

      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        const strength = Number.parseFloat(element.dataset.parallax || '0.1')
        const trigger =
          element.closest('[data-parallax-scope]') || element.parentElement || element

        gsap.fromTo(
          element,
          { yPercent: -strength * 55 },
          {
            yPercent: strength * 55,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )
      })

      gsap.utils.toArray('[data-line]').forEach((element) => {
        const trigger = element.closest('[data-line-scope]') || element.parentElement
        gsap.fromTo(
          element,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top 72%',
              end: 'bottom 72%',
              scrub: 0.5,
            },
          },
        )
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const timeout = window.setTimeout(refresh, 700)

    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [])
}
