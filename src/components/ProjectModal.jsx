import { useEffect } from 'react'

/**
 * Modal de detalles del proyecto.
 * Muestra información completa con animación.
 */
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

  return (
    <div
      onClick={onClose}
      style={styles.overlay}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          ...styles.modal,
          borderLeft: `4px solid ${project.color}`,
          animation: 'bounce-in 0.4s ease',
        }}
      >
        {/* Header del modal */}
        <div style={styles.modalHeader}>
          <span style={{ fontSize: '2.5rem' }}>{project.icon}</span>
          <div style={styles.modalTitleGroup}>
            <h2 style={styles.modalTitle}>{project.name}</h2>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.githubLink,
                color: project.color,
              }}
            >
              Ver en GitHub ↗
            </a>
          </div>
          <button onClick={onClose} style={styles.closeButton}>
            ✕
          </button>
        </div>

        {/* Descripción */}
        <p style={styles.modalDescription}>{project.description}</p>

        {/* Tecnologías */}
        <div style={styles.techSection}>
          <h3 style={styles.techSectionTitle}>Tecnologías</h3>
          <div style={styles.techGrid}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  ...styles.techBadge,
                  background: `${project.color}15`,
                  color: project.color,
                  border: `1px solid ${project.color}40`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Stats decorativas */}
        <div style={styles.statsRow}>
          <div style={styles.stat}>
            <span style={styles.statValue}>{project.tech.length}</span>
            <span style={styles.statLabel}>Tecnologías</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statValue}>🔗</span>
            <span style={styles.statLabel}>Público</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statValue}>⭐</span>
            <span style={styles.statLabel}>Portfolio</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modal: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    padding: '32px',
    maxWidth: '600px',
    width: '100%',
    maxHeight: '80vh',
    overflowY: 'auto',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
    position: 'relative',
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    marginBottom: '20px',
  },
  modalTitleGroup: {
    flex: 1,
  },
  modalTitle: {
    fontSize: '1.4rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '4px',
  },
  githubLink: {
    fontSize: '0.85rem',
    fontWeight: 500,
    transition: 'opacity 0.2s',
  },
  closeButton: {
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
    flexShrink: 0,
  },
  modalDescription: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
    marginBottom: '24px',
  },
  techSection: {
    marginBottom: '24px',
  },
  techSectionTitle: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '12px',
  },
  techGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  techBadge: {
    fontSize: '0.8rem',
    padding: '6px 14px',
    borderRadius: '20px',
    fontWeight: 500,
  },
  statsRow: {
    display: 'flex',
    gap: '24px',
    paddingTop: '20px',
    borderTop: '1px solid var(--border)',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  statValue: {
    fontSize: '1.3rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
}
