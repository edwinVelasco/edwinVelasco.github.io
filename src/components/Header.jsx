import { useState, useEffect } from 'react'

/**
 * Header con nombre, título y navegación.
 * Incluye efecto de escritura y scroll detection.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [typedText, setTypedText] = useState('')
  const fullText = 'Desarrollador Full Stack'
  const [typingIndex, setTypingIndex] = useState(0)

  // Efecto de máquina de escribir
  useEffect(() => {
    if (typingIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typingIndex + 1))
        setTypingIndex(prev => prev + 1)
      }, 80)
      return () => clearTimeout(timeout)
    }
  }, [typingIndex, fullText])

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '12px 0' : '20px 0',
        background: scrolled ? 'rgba(10, 10, 15, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition: 'all var(--transition)',
      }}
    >
      <div style={styles.container}>
        <div style={styles.logo}>
          <span style={{ fontSize: '1.5rem' }}>👨‍💻</span>
          <span style={styles.logoText}>Edwin Velasco</span>
        </div>

        <nav style={styles.nav}>
          {['inicio', 'proyectos', 'habilidades', 'contacto'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              style={styles.navButton}
              onMouseEnter={(e) => {
                e.target.style.color = 'var(--accent)'
                e.target.style.background = 'var(--accent-glow)'
              }}
              onMouseLeave={(e) => {
                e.target.style.color = 'var(--text-secondary)'
                e.target.style.background = 'transparent'
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  logoText: {
    fontSize: '1.2rem',
    fontWeight: 700,
    background: 'var(--gradient-1)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  nav: {
    display: 'flex',
    gap: '8px',
  },
  navButton: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-secondary)',
    padding: '8px 16px',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 500,
    transition: 'all var(--transition)',
    fontFamily: 'inherit',
  },
}
