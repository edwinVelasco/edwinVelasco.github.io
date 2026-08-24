import { useEffect, useRef, useState } from 'react'

/**
 * Fondo de partículas animadas con canvas.
 * Crea partículas flotantes que se mueven suavemente.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight })

  useEffect(() => {
    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let mouse = { x: null, y: null }

    const handleMouse = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouse)

    const createParticles = () => {
      const count = Math.min(Math.floor((size.width * size.height) / 15000), 120)
      const particles = []
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * size.width,
          y: Math.random() * size.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.1,
          color: ['99,102,241', '139,92,246', '6,182,212', '236,72,153'][Math.floor(Math.random() * 4)],
        })
      }
      particlesRef.current = particles
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, size.width, size.height)
      const particles = particlesRef.current

      particles.forEach((p, i) => {
        // Actualizar posición
        p.x += p.vx
        p.y += p.vy

        // Rebote en bordes
        if (p.x < 0 || p.x > size.width) p.vx *= -1
        if (p.y < 0 || p.y > size.height) p.vy *= -1

        // Interacción con mouse
        if (mouse.x !== null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            const force = (150 - dist) / 150
            p.x += (dx / dist) * force * 2
            p.y += (dy / dist) * force * 2
          }
        }

        // Dibujar partícula
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`
        ctx.fill()

        // Dibujar conexiones
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(${p.color}, ${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animationRef.current = requestAnimationFrame(drawParticles)
    }

    createParticles()
    drawParticles()

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [size])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
