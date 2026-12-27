import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useEnvironment'

const spring = { stiffness: 120, damping: 18, mass: 0.5 }

export default function AboutPortrait3D() {
  const reduced = useReducedMotion()
  const sceneRef = useRef(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), spring)
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), spring)
  const ringX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), spring)
  const ringY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-8, 8]), spring)
  const glowX = useSpring(useTransform(pointerX, [-0.5, 0.5], [16, -16]), spring)
  const glowY = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), spring)
  const chipX = useSpring(useTransform(pointerX, [-0.5, 0.5], [9, -9]), spring)
  const chipY = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), spring)

  const handleMove = (event) => {
    if (reduced || !sceneRef.current) return
    const rect = sceneRef.current.getBoundingClientRect()
    const nx = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5))
    const ny = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5))
    pointerX.set(nx)
    pointerY.set(ny)
    sceneRef.current.style.setProperty('--mx', `${(nx + 0.5) * 100}%`)
    sceneRef.current.style.setProperty('--my', `${(ny + 0.5) * 100}%`)
  }

  const handleLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
    sceneRef.current?.style.setProperty('--mx', '50%')
    sceneRef.current?.style.setProperty('--my', '30%')
  }

  const drift = (x, y) => (reduced ? undefined : { x, y })

  return (
    <div
      ref={sceneRef}
      className="about-scene"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.span className="about-aura" style={drift(glowX, glowY)} aria-hidden="true" />
      <motion.span
        className="about-ring about-ring--outer"
        style={drift(ringX, ringY)}
        aria-hidden="true"
      />
      <motion.span
        className="about-ring about-ring--dashed"
        style={drift(ringX, ringY)}
        aria-hidden="true"
      >
        <span className="about-ring-spin">
          <span className="about-ring-dot" />
        </span>
      </motion.span>

      <div className="about-float">
        <motion.div
          className="about-tilt"
          style={reduced ? undefined : { rotateX, rotateY }}
        >
          <div className="about-card">
            <div className="about-card-inner">
              <span className="about-card-backdrop" aria-hidden="true" />
              <img
                src={profile.photo}
                alt="Portrait of Muhammad Aashir wearing a black suit"
                width="1086"
                height="1448"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <span className="about-card-shade" aria-hidden="true" />
            </div>
            <span className="about-card-badge">
              <span className="about-status-dot" aria-hidden="true" />
              Web Developer
            </span>
            <span className="about-card-glare" aria-hidden="true" />
          </div>
        </motion.div>

        <motion.div
          className="about-chip"
          style={reduced ? undefined : { x: chipX, y: chipY, z: 44 }}
        >
          <span className="about-chip-icon" aria-hidden="true">
            <Briefcase size={15} strokeWidth={1.9} />
          </span>
          <span>
            <span className="about-chip-label">CFO at NovaroX Digital Company</span>
            <span className="about-chip-value">Since January 2026</span>
          </span>
        </motion.div>
      </div>
    </div>
  )
}
