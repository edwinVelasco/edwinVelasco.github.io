import { useState, useEffect, useRef } from 'react'
import ParticleBackground from './components/ParticleBackground'
import Header from './components/Header'
import ProjectCard from './components/ProjectCard'
import TechFilter from './components/TechFilter'
import SkillBar from './components/SkillBar'
import ProjectModal from './components/ProjectModal'
import { projects, skills } from './data/projects.js'

export default function App() {
  const [selectedTechs, setSelectedTechs] = useState(['Todas'])
  const [selectedProject, setSelectedProject] = useState(null)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const sectionRefs = useRef({})

  // Filtrar proyectos
  const filteredProjects = selectedTechs.includes('Todas')
    ? projects
    : projects.filter((p) =>
        p.tech.some((t) => selectedTechs.includes(t))
      )

  // Toggle tecnología
  const handleTechSelect = (tech) => {
    if (tech === 'Todas') {
      setSelectedTechs(['Todas'])
      return
    }
    const newSelected = selectedTechs.includes('Todas')
      ? [tech]
      : selectedTechs.includes(tech)
        ? selectedTechs.filter((t) => t !== tech)
        : [...selectedTechs, tech]

    setSelectedTechs(newSelected.length === 0 ? ['Todas'] : newSelected)
  }

  // Intersection Observer para animaciones al scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 }
    )

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const registerSection = (id, el) => {
    sectionRefs.current[id] = el
  }

  return (
    <div style={styles.app}>
      <ParticleBackground />
      <Header />

      {/* ===== HERO ===== */}
      <section
        id="inicio"
        ref={(el) => registerSection('inicio', el)}
        style={styles.hero}
      >
        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>
            <span style={{ animation: 'pulse-glow 2s infinite' }}>✨</span>
            Disponible para trabajar
          </div>

          <h1 style={styles.heroTitle}>
            Hola, soy{' '}
            <span style={styles.heroName}>
              Edwin{' '}
              <span style={styles.heroAccent}>Velasco</span>
            </span>
          </h1>

          <p style={styles.heroSubtitle}>
            Desarrollador Full Stack apasionado por crear soluciones{' '}
            <span style={{ color: 'var(--accent)' }}>elegantes</span> y{' '}
            <span style={{ color: '#06b6d4' }}>escalables</span>.
          </p>

          <p style={styles.heroDescription}>
            Especializado en <strong>Python</strong> (Django, Flask),{' '}
            <strong>JavaScript</strong> (Node.js, Express, Angular, Vue.js) y{' '}
            <strong>APIs REST</strong>. Experiencia en arquitectura de software,
            procesamiento asíncrono, contenedores con Docker y despliegue en la nube.
          </p>

          <div style={styles.heroActions}>
            <button
              onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}
              style={styles.btnPrimary}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 8px 30px rgba(99, 102, 241, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 4px 20px rgba(99, 102, 241, 0.3)'
              }}
            >
              Ver Proyectos 🚀
            </button>
            <button
              onClick={() => document.getElementById('habilidades')?.scrollIntoView({ behavior: 'smooth' })}
              style={styles.btnSecondary}
              onMouseEnter={(e) => {
                e.target.style.borderColor = 'var(--accent)'
                e.target.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = 'var(--border)'
                e.target.style.color = 'var(--text-secondary)'
              }}
            >
              Habilidades
            </button>
          </div>

          {/* Stats */}
          <div style={styles.statsRow}>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{projects.length}</span>
              <span style={styles.statLabel}>Proyectos</span>
            </div>
            <div style={styles.statDivider} />
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{skills.length}</span>
              <span style={styles.statLabel}>Tecnologías</span>
            </div>
            <div style={styles.statDivider} />
            <div style={styles.statItem}>
              <span style={styles.statNumber}>10+</span>
              <span style={styles.statLabel}>Años exp.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROYECTOS ===== */}
      <section
        id="proyectos"
        ref={(el) => registerSection('proyectos', el)}
        style={styles.section}
      >
        <div style={styles.sectionHeader}>
          <span style={styles.sectionEmoji}>💼</span>
          <h2 style={styles.sectionTitle}>Proyectos</h2>
          <p style={styles.sectionSubtitle}>
            Una selección de mis trabajos más relevantes
          </p>
        </div>

        <TechFilter selected={selectedTechs} onSelect={handleTechSelect} />

        <div style={styles.projectsGrid}>
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={setSelectedProject}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div style={styles.emptyState}>
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <p style={{ color: 'var(--text-secondary)' }}>
              No se encontraron proyectos con esa tecnología.
            </p>
          </div>
        )}
      </section>

      {/* ===== HABILIDADES ===== */}
      <section
        id="habilidades"
        ref={(el) => registerSection('habilidades', el)}
        style={styles.section}
      >
        <div style={styles.sectionHeader}>
          <span style={styles.sectionEmoji}>⚡</span>
          <h2 style={styles.sectionTitle}>Habilidades Técnicas</h2>
          <p style={styles.sectionSubtitle}>
            Tecnologías y herramientas con las que trabajo día a día
          </p>
        </div>

        <div style={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section
        id="contacto"
        ref={(el) => registerSection('contacto', el)}
        style={styles.section}
      >
        <div style={styles.contactCard}>
          <span style={{ fontSize: '3rem' }}>📬</span>
          <h2 style={styles.contactTitle}>¿Trabajamos juntos?</h2>
          <p style={styles.contactText}>
            Estoy buscando nuevas oportunidades como desarrollador Full Stack.
            Si tienes un proyecto interesante o una vacante, ¡me encantaría hablar!
          </p>
          <div style={styles.contactLinks}>
            <a
              href="https://github.com/edwinVelasco"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.contactLink}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.background = 'var(--accent-glow)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              🐙 GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/edwin-alberto-velasco/"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.contactLink}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0077b5'
                e.currentTarget.style.background = 'rgba(0, 119, 181, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              💼 LinkedIn
            </a>
            <a
              href="mailto:edwinalbertovelasco8g@gmail.com"
              style={styles.contactLink}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#ea4335'
                e.currentTarget.style.background = 'rgba(234, 67, 53, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              ✉️ Email
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={styles.footer}>
        <p>
          Hecho con <span style={{ color: '#ef4444' }}>❤</span> por{' '}
          <strong>Edwin Velasco</strong> · {new Date().getFullYear()}
        </p>
      </footer>

      {/* ===== MODAL ===== */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    position: 'relative',
  },

  // Hero
  hero: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '120px 24px 80px',
    position: 'relative',
    zIndex: 1,
  },
  heroContent: {
    maxWidth: '800px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
    animation: 'slide-up 0.8s ease',
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 20px',
    borderRadius: '20px',
    background: 'var(--accent-glow)',
    border: '1px solid var(--accent)40',
    fontSize: '0.85rem',
    color: 'var(--accent)',
    fontWeight: 500,
  },
  heroTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
  },
  heroName: {
    background: 'var(--gradient-1)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroAccent: {
    background: 'var(--gradient-2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
    color: 'var(--text-secondary)',
    maxWidth: '600px',
  },
  heroDescription: {
    fontSize: '0.95rem',
    color: 'var(--text-muted)',
    maxWidth: '650px',
    lineHeight: 1.7,
  },
  heroActions: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  btnPrimary: {
    padding: '14px 32px',
    borderRadius: '12px',
    background: 'var(--gradient-1)',
    border: 'none',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all var(--transition)',
    fontFamily: 'inherit',
    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)',
  },
  btnSecondary: {
    padding: '14px 32px',
    borderRadius: '12px',
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all var(--transition)',
    fontFamily: 'inherit',
  },
  statsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    marginTop: '16px',
    padding: '20px 0',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  statNumber: {
    fontSize: '1.8rem',
    fontWeight: 800,
    background: 'var(--gradient-1)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  statLabel: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  statDivider: {
    width: '1px',
    height: '40px',
    background: 'var(--border)',
  },

  // Section
  section: {
    position: 'relative',
    zIndex: 1,
    padding: '80px 24px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '48px',
  },
  sectionEmoji: {
    fontSize: '2.5rem',
    display: 'block',
    marginBottom: '12px',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: 800,
    marginBottom: '8px',
  },
  sectionSubtitle: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
  },

  // Projects grid
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    gap: '20px',
    marginTop: '32px',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
  },

  // Skills grid
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '12px',
  },

  // Contact
  contactCard: {
    textAlign: 'center',
    padding: '60px 40px',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    maxWidth: '600px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },
  contactTitle: {
    fontSize: '1.8rem',
    fontWeight: 700,
  },
  contactText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  contactLinks: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  contactLink: {
    padding: '12px 24px',
    borderRadius: '12px',
    border: '1px solid var(--border)',
    background: 'transparent',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all var(--transition)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
  },

  // Footer
  footer: {
    textAlign: 'center',
    padding: '40px 24px',
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    position: 'relative',
    zIndex: 1,
  },
}
