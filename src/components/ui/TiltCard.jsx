import { useEffect, useRef } from 'react'

export default function TiltCard({ children, className = '', maxTilt = 5 }) {
  const cardRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
    }
  }, [])

  const handleMove = (event) => {
    const card = cardRef.current
    if (!card) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
    frameRef.current = window.requestAnimationFrame(() => {
      card.style.setProperty('--ry', `${(px - 0.5) * maxTilt * 2}deg`)
      card.style.setProperty('--rx', `${(0.5 - py) * maxTilt * 2}deg`)
      card.style.setProperty('--mx', `${px * 100}%`)
      card.style.setProperty('--my', `${py * 100}%`)
    })
  }

  const handleLeave = () => {
    const card = cardRef.current
    if (!card) return
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="tilt-wrap">
      <div
        ref={cardRef}
        className={`tilt-card ${className}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        {children}
        <div className="tilt-glare" aria-hidden="true" />
      </div>
    </div>
  )
}
