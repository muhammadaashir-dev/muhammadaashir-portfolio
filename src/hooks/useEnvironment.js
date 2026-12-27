import { useEffect, useRef, useState } from 'react'

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useInView(ref, { rootMargin = '0px', threshold = 0 } = {}) {
  const [inView, setInView] = useState(false)
  const [hasBeenInView, setHasBeenInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      setHasBeenInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setHasBeenInView(true)
      },
      { rootMargin, threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, rootMargin, threshold])

  return { inView, hasBeenInView }
}

export function useLazyScene({ rootMargin = '320px', delay = 180 } = {}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { inView, hasBeenInView } = useInView(ref, { rootMargin })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (reduced || !hasBeenInView) return undefined
    const timeout = window.setTimeout(() => setReady(true), delay)
    return () => window.clearTimeout(timeout)
  }, [hasBeenInView, reduced, delay])

  return {
    ref,
    ready: ready && !reduced,
    active: ready && inView && !reduced,
    reduced,
  }
}
