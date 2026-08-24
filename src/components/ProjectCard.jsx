import { useState } from 'react'

/**
 * Tarjeta de proyecto con hover effects y modal de detalles.
 */
export default function ProjectCard({ project, index, onClick }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <>
      <div
        onClick={() => onClick(project)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          ...styles.card,
          borderLeft: `3px solid ${project.color}`,
          background: isHovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
          transform: isHovered
            ? 'translateY(-8px) scale(1.02)'
            : 'translateY(0) scale(1)',
          boxShadow: isHovered
            ? `0 12px 40px ${project.color}30, var(--shadow)`
            : 'var(--shadow)',
          animationDelay: `${index * 0.05}s`,
          cursor: 'pointer',
        }}
      >
        {/* Icono y título */}
        <div style={styles.cardHeader}>
          <span style={{ ...styles.icon, fontSize: '2rem' }}>{project.icon}</span>
          <h3 style={styles.cardTitle}>{project.name}</h3>
        </div>

        {/* Descripción */}
        <p style={styles.description}>{project.description}</p>

        {/* Tecnologías */}
        <div style={styles.techList}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                ...styles.techTag,
                background: `${project.color}15`,
                color: project.color,
                border: `1px solid ${project.color}30`,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Link */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{
            ...styles.link,
            color: project.color,
          }}
          onMouseEnter={(e) => {
            e.target.style.textDecoration = 'underline'
          }}
          onMouseLeave={(e) => {
            e.target.style.textDecoration = 'none'
          }}
        >
          Ver en GitHub →
        </a>
      </div>

      {/* Modal */}
      {isHovered && (
        <div
          style={styles.shimmer}
          onClick={() => onClick(project)}
        />
      )}
    </>
  )
}

const styles = {
  card: {
    padding: '24px',
    borderRadius: 'var(--radius)',
    transition: 'all var(--transition)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    position: 'relative',
    overflow: 'hidden',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  icon: {
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    lineHeight: 1.3,
  },
  description: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    flex: 1,
  },
  techList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  techTag: {
    fontSize: '0.75rem',
    padding: '3px 10px',
    borderRadius: '20px',
    fontWeight: 500,
    whiteSpace: 'nowrap',
  },
  link: {
    fontSize: '0.85rem',
    fontWeight: 500,
    transition: 'all var(--transition)',
    alignSelf: 'flex-start',
  },
  shimmer: {
    display: 'none',
  },
}
