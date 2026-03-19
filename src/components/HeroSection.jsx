import { Canvas } from '@react-three/fiber'
import AqueductModel from './AqueductModel'

const NAV_ITEMS = ['El Centro', 'Ciclos Formativos', 'Instalaciones', 'Noticias', 'Contacto']

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      background: 'linear-gradient(160deg, #050d1f 0%, #0a1628 60%, #060d1a 100%)',
      overflow: 'hidden',
      fontFamily: "'Space Grotesk', sans-serif",
    }}>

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
        background: 'rgba(5, 13, 31, 0.7)',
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
                fontSize: '13px',
                fontWeight: 500,
                letterSpacing: '0.04em',
                cursor: 'pointer',
                fontFamily: "'Space Grotesk', sans-serif",
                transition: 'color 0.2s',
                padding: '4px 0',
              }}
              onMouseEnter={e => e.target.style.color = '#c8ff00'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
            >
              {item}
            </button>
          ))}
        </div>
        <button style={{
          background: '#c8ff00',
          color: '#050d1f',
          border: 'none',
          borderRadius: '4px',
          padding: '10px 22px',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          fontFamily: "'Space Grotesk', sans-serif",
        }}
          onMouseEnter={e => e.target.style.background = '#d4ff33'}
          onMouseLeave={e => e.target.style.background = '#c8ff00'}
        >
          Matricúlate
        </button>
      </nav>

      {/* CANVAS 3D — ocupa toda la pantalla, recibe todos los clicks */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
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

      {/* TEXTO — pointer-events none para no bloquear la isla */}
      <div style={{
        position: 'absolute',
        bottom: '12%',
        left: '48px',
        zIndex: 20,
        maxWidth: '460px',
        pointerEvents: 'none',
      }}>
        <div style={{
          display: 'inline-block',
          background: '#7c3aed',
          color: '#ffffff',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '6px 14px',
          marginBottom: '20px',
        }}>
          Mérida · Extremadura
        </div>

        <h1 style={{
          fontSize: 'clamp(52px, 8vw, 96px)',
          fontWeight: 700,
          lineHeight: 0.95,
          color: '#ffffff',
          marginBottom: '20px',
          letterSpacing: '-0.03em',
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          IES<br />
          <span style={{ color: '#c8ff00' }}>Albarregas</span>
        </h1>

        <p style={{
          fontSize: '15px',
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
            background: '#ff3d00',
            color: '#ffffff',
            border: 'none',
            padding: '14px 32px',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
            onMouseEnter={e => e.target.style.background = '#ff6030'}
            onMouseLeave={e => e.target.style.background = '#ff3d00'}
          >
            Conoce el Centro
          </button>
          <button style={{
            background: 'transparent',
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.25)',
            padding: '14px 32px',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
            onMouseEnter={e => { e.target.style.borderColor = '#c8ff00'; e.target.style.color = '#c8ff00' }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.color = '#ffffff' }}
          >
            Ver Ciclos
          </button>
        </div>
      </div>

      {/* SCROLL */}
      <div style={{
        position: 'absolute',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        color: 'rgba(255,255,255,0.2)',
        fontSize: '10px',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        pointerEvents: 'none',
      }}>
      
      </div>

    </section>
  )
}