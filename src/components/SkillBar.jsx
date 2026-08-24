import { useState, useEffect, useRef } from 'react'
import { techColors } from '../data/projects.js'

/**
 * Barra de habilidad con animación de progreso.
 * Se activa cuando es visible en viewport.
 */
export default function SkillBar({ skill, index }) {
  const [width, setWidth] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animar el ancho
          let start = 0
          const end = skill.level
          const duration = 1500
          const startTime = performance.now()

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Easing: ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setWidth(Math.round(start + (end - start) * eased))

            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [skill.level])

  const color = techColors[skill.name] || '#6366f1'

  return (
    <div
      ref={ref}
      style={styles.container}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateX(8px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateX(0)'
      }}
    >
      <div style={skillHeader(width, color)}>
        <span style={styles.skillIcon}>{skill.icon}</span>
        <span style={styles.skillName}>{skill.name}</span>
        <span style={{ ...styles.skillPercent, color }}>{width}%</span>
      </div>
      <div style={styles.track}>
        <div
          style={{
            ...styles.fill,
            width: isVisible ? `${width}%` : '0%',
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
            transitionDelay: `${index * 0.05}s`,
          }}
        />
      </div>
    </div>
  )
}

const skillHeader = (width, color) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px',
})

const styles = {
  container: {
    padding: '16px 20px',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--bg-card)',
    transition: 'transform var(--transition)',
    cursor: 'default',
  },
  skillIcon: {
    fontSize: '1.2rem',
  },
  skillName: {
    fontSize: '0.95rem',
    fontWeight: 500,
    flex: 1,
    marginLeft: '8px',
  },
  skillPercent: {
    fontSize: '0.85rem',
    fontWeight: 700,
    fontVariantNumeric: 'tabular-nums',
  },
  track: {
    height: '6px',
    borderRadius: '3px',
    background: 'var(--bg-secondary)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
  },
}
