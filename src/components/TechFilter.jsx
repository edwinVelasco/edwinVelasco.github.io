import { techColors } from '../data/projects.js'

/**
 * Filtro de tecnologías con chips interactivos.
 * Permite filtrar proyectos por una o varias tecnologías.
 */
export default function TechFilter({ selected, onSelect }) {
  const allTechs = [
    'Todas',
    ...Array.from(new Set([
      'Python', 'Django', 'Flask', 'JavaScript', 'Node.js', 'Express',
      'Angular', 'Vue.js', 'Nuxt', 'C#', '.NET', 'Xamarin',
      'PostgreSQL', 'MongoDB', 'MySQL', 'Docker', 'Celery', 'Redis',
      'Firebase', 'Google Cloud', 'pytest', 'HTML', 'CSS',
      'REST APIs', 'Serverless',
    ])).sort(),
  ]

  return (
    <div style={styles.container}>
      <div style={styles.chips}>
        {allTechs.map((tech) => {
          const isSelected = selected.includes(tech)
          const color = tech === 'Todas' ? 'var(--accent)' : (techColors[tech] || '#6366f1')

          return (
            <button
              key={tech}
              onClick={() => onSelect(tech)}
              style={{
                ...styles.chip,
                background: isSelected
                  ? `${color}25`
                  : 'transparent',
                color: isSelected ? color : 'var(--text-secondary)',
                border: `1px solid ${isSelected ? color : 'var(--border)'}${isSelected ? '80' : ''}`,
                boxShadow: isSelected ? `0 0 12px ${color}20` : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.target.style.borderColor = `${color}60`
                  e.target.style.color = color
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.target.style.borderColor = 'var(--border)'
                  e.target.style.color = 'var(--text-secondary)'
                }
              }}
            >
              {tech === 'Todas' && '🌟 '}
              {tech}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    padding: '8px 0',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
  },
  chip: {
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-secondary)',
    fontFamily: 'inherit',
    whiteSpace: 'nowrap',
  },
}
