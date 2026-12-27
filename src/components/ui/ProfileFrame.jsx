import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profile } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useEnvironment'

const spring = { stiffness: 110, damping: 20, mass: 0.6 }
const ease = [0.16, 1, 0.3, 1]

const PARTICLES = [
  { x: '80%', y: '20%', size: 5, z: 72, delay: '-1.5s', duration: '9s', opacity: 0.75 },
  { x: '14%', y: '42%', size: 4, z: 46, delay: '-4.2s', duration: '11s', opacity: 0.5 },
  { x: '90%', y: '62%', size: 6, z: 94, delay: '-6.5s', duration: '12s', opacity: 0.4 },
  { x: '24%', y: '8%', size: 3, z: 34, delay: '-2.8s', duration: '8s', opacity: 0.6 },
]

export default function ProfileFrame() {
  const reduced = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const sx = useSpring(pointerX, spring)
  const sy = useSpring(pointerY, spring)

  const rotateX = useTransform(sy, [-1, 1], [4, -4])
  const rotateY = useTransform(sx, [-1, 1], [-6.5, 6.5])
  const figureX = useTransform(sx, [-1, 1], [-7, 7])
  const figureY = useTransform(sy, [-1, 1], [-5, 5])
  const auraX = useTransform(sx, [-1, 1], [24, -24])
  const auraY = useTransform(sy, [-1, 1], [16, -16])
  const spotX = useTransform(sx, [-1, 1], [-28, 28])
  const spotY = useTransform(sy, [-1, 1], [-20, 20])
  const rimX = useTransform(sx, [-1, 1], [-11, 11])
  const rimY = useTransform(sy, [-1, 1], [-7, 7])
  const ringX = useTransform(sx, [-1, 1], [16, -16])
  const ringY = useTransform(sy, [-1, 1], [10, -10])

  useEffect(() => {
    if (reduced) return undefined

    const handleMove = (event) => {
      if (event.pointerType !== 'mouse') return
      if (window.scrollY > window.innerHeight) return
      const nx = (event.clientX / window.innerWidth - 0.5) * 2
      const ny = (event.clientY / window.innerHeight - 0.5) * 2
      pointerX.set(Math.max(-1, Math.min(1, nx)))
      pointerY.set(Math.max(-1, Math.min(1, ny)))
    }

    const handleLeave = () => {
      pointerX.set(0)
      pointerY.set(0)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    window.addEventListener('blur', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
      window.removeEventListener('blur', handleLeave)
    }
  }, [reduced, pointerX, pointerY])

  const drift = (x, y) => (reduced ? undefined : { x, y })

  return (
    <div
      className="portrait-stage"
      style={{ '--portrait-photo': `url(${profile.photo})` }}
    >
      <motion.span
        className="portrait-aura"
        style={drift(auraX, auraY)}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.2, ease }}
        aria-hidden="true"
      />

      <motion.div
        className="portrait-ring"
        style={drift(ringX, ringY)}
        initial={reduced ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.45, ease }}
        aria-hidden="true"
      >
        <span className="portrait-ring-spin">
          <span className="portrait-ring-dot" />
        </span>
      </motion.div>

      <motion.span
        className="portrait-spot"
        style={drift(spotX, spotY)}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.3, delay: 0.35, ease }}
        aria-hidden="true"
      />

      <div className="portrait-float">
        <motion.div
          className="portrait-rise"
          initial={reduced ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.28, ease }}
        >
          <motion.div
            className="portrait-tilt"
            style={reduced ? undefined : { x: figureX, y: figureY, rotateX, rotateY }}
          >
            <motion.span className="portrait-rim" style={drift(rimX, rimY)} aria-hidden="true" />

            <img
              className="portrait-image"
              src={profile.photo}
              alt="Portrait of Muhammad Aashir"
              width="1086"
              height="1448"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable="false"
            />

            {PARTICLES.map((particle) => (
              <span
                key={`${particle.x}-${particle.y}`}
                className="portrait-particle"
                style={{ '--x': particle.x, '--y': particle.y, '--z': particle.z }}
                aria-hidden="true"
              >
                <i
                  style={{
                    '--s': `${particle.size}px`,
                    '--o': particle.opacity,
                    '--d': particle.duration,
                    '--delay': particle.delay,
                  }}
                />
              </span>
            ))}
          </motion.div>

          <span className="portrait-shadow" aria-hidden="true" />
        </motion.div>
      </div>
    </div>
  )
}
