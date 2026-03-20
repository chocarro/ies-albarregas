import { Canvas } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import AqueductModel from './AqueductModel'

const NAV_ITEMS = ['El Centro', 'Ciclos Formativos', 'Instalaciones', 'Noticias', 'Contacto']

function Stars() {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animFrame

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.008 + 0.002,
      dir: Math.random() > 0.5 ? 1 : -1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      stars.forEach(s => {
        s.alpha += s.speed * s.dir
        if (s.alpha >= 1 || s.alpha <= 0) s.dir *= -1
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`
        ctx.fill()
      })
      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  )
}

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      background: 'linear-gradient(160deg, #050d1f 0%, #0a1628 60%, #060d1a 100%)',
      overflow: 'hidden',
      fontFamily: "'Outfit', sans-serif",
    }}>

      {/* ESTRELLAS */}
      <Stars />

      {/* NAVBAR */}
      <nav style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 30,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 48px',
        height: '68px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        background: 'rgba(5,13,31,0.7)',
        pointerEvents: 'auto',
      }}>
        <img
          src="/logo_alb.png"
          alt="IES Albarregas"
          style={{ height: '36px', width: 'auto' }}
        />
        <div style={{ display: 'flex', gap: '32px' }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.5)',
                fontSize: '14px',
                fontWeight: 500,
                letterSpacing: '0.02em',
                cursor: 'pointer',
                fontFamily: "'Outfit', sans-serif",
                transition: 'color 0.2s',
                padding: '4px 0',
              }}
              onMouseEnter={e => e.target.style.color = '#c84b2f'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
            >
              {item}
            </button>
          ))}
        </div>
        <button style={{
          background: '#c84b2f',
          color: '#ffffff',
          border: 'none',
          borderRadius: '6px',
          padding: '10px 22px',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          fontFamily: "'Outfit', sans-serif",
          transition: 'background 0.2s',
        }}
          onMouseEnter={e => e.target.style.background = '#a83a20'}
          onMouseLeave={e => e.target.style.background = '#c84b2f'}
        >
          Matricúlate
        </button>
      </nav>

      {/* CANVAS 3D */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 2,
      }}>
        <Canvas
          camera={{ position: [0, 4, 14], fov: 45 }}
          gl={{ alpha: true }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          style={{ width: '100%', height: '100%' }}
        >
          <AqueductModel />
        </Canvas>
      </div>

      {/* TEXTO */}
      <div style={{
        position: 'absolute',
        bottom: '12%',
        left: '48px',
        zIndex: 20,
        maxWidth: '480px',
        pointerEvents: 'none',
      }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(200,75,47,0.15)',
          border: '1px solid rgba(200,75,47,0.4)',
          color: '#c84b2f',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '6px 14px',
          borderRadius: '4px',
          marginBottom: '20px',
        }}>
          Mérida · Extremadura
        </div>

        <h1 style={{
          fontSize: 'clamp(52px, 8vw, 96px)',
          fontWeight: 800,
          lineHeight: 0.95,
          color: '#ffffff',
          marginBottom: '20px',
          letterSpacing: '-0.03em',
          fontFamily: "'Outfit', sans-serif",
        }}>
          IES<br />
          <span style={{ color: '#c84b2f' }}>Albarregas</span>
        </h1>

        <p style={{
          fontSize: '16px',
          color: 'rgba(255,255,255,0.45)',
          lineHeight: 1.7,
          marginBottom: '32px',
          fontWeight: 400,
          maxWidth: '360px',
        }}>
          Formación profesional de excelencia en el corazón de la ciudad romana.
        </p>

        <div style={{ display: 'flex', gap: '12px', pointerEvents: 'auto' }}>
          <button style={{
            background: '#c84b2f',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            padding: '14px 32px',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Outfit', sans-serif",
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.target.style.background = '#a83a20'}
            onMouseLeave={e => e.target.style.background = '#c84b2f'}
          >
            Conoce el Centro
          </button>
          <button style={{
            background: 'transparent',
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '6px',
            padding: '14px 32px',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Outfit', sans-serif",
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.target.style.borderColor = '#c84b2f'; e.target.style.color = '#c84b2f' }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.color = '#ffffff' }}
          >
            Ver Ciclos
          </button>
        </div>
      </div>

      

    </section>
  )
}