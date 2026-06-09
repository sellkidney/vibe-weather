import { useEffect, useRef } from 'react'

const CONFIGS = {
  sunny: {
    count: 40,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.5 - 0.2,
      alpha: Math.random() * 0.6 + 0.2,
      color: `hsl(${42 + Math.random() * 20}, 100%, ${60 + Math.random() * 20}%)`,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.color
      ctx.globalAlpha = p.alpha
      ctx.fill()
    },
    update: (p, canvas) => {
      p.x += p.vx
      p.y += p.vy
      p.alpha -= 0.002
      if (p.alpha <= 0 || p.y < 0) {
        p.x = Math.random() * canvas.width
        p.y = canvas.height + 5
        p.alpha = Math.random() * 0.6 + 0.2
      }
    },
  },
  stars: {
    count: 60,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      pulse: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'white'
      ctx.globalAlpha = 0.3 + Math.sin(p.pulse) * 0.3
      ctx.fill()
    },
    update: (p) => {
      p.pulse += p.speed
    },
  },
  rain: {
    count: 80,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: Math.random() * 14 + 6,
      speed: Math.random() * 6 + 8,
      alpha: Math.random() * 0.5 + 0.2,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x - 2, p.y + p.len)
      ctx.strokeStyle = '#93c5fd'
      ctx.globalAlpha = p.alpha
      ctx.lineWidth = 1.2
      ctx.stroke()
    },
    update: (p, canvas) => {
      p.y += p.speed
      p.x -= 1
      if (p.y > canvas.height) {
        p.y = -p.len
        p.x = Math.random() * canvas.width
      }
    },
  },
  snow: {
    count: 50,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      speed: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.8,
      alpha: Math.random() * 0.6 + 0.3,
      drift: Math.random() * Math.PI * 2,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'white'
      ctx.globalAlpha = p.alpha
      ctx.fill()
    },
    update: (p, canvas) => {
      p.drift += 0.02
      p.x += p.vx + Math.sin(p.drift) * 0.5
      p.y += p.speed
      if (p.y > canvas.height) {
        p.y = -5
        p.x = Math.random() * canvas.width
      }
    },
  },
  storm: {
    count: 70,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: Math.random() * 18 + 8,
      speed: Math.random() * 10 + 12,
      alpha: Math.random() * 0.4 + 0.15,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x - 3, p.y + p.len)
      ctx.strokeStyle = '#818cf8'
      ctx.globalAlpha = p.alpha
      ctx.lineWidth = 1.5
      ctx.stroke()
    },
    update: (p, canvas) => {
      p.y += p.speed
      p.x -= 2
      if (p.y > canvas.height) {
        p.y = -p.len
        p.x = Math.random() * canvas.width
      }
    },
  },
  floating: {
    count: 20,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 30 + 15,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.06 + 0.02,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'white'
      ctx.globalAlpha = p.alpha
      ctx.fill()
    },
    update: (p, canvas) => {
      p.x += p.vx
      p.y += p.vy
      if (p.x < -p.r) p.x = canvas.width + p.r
      if (p.x > canvas.width + p.r) p.x = -p.r
      if (p.y < -p.r) p.y = canvas.height + p.r
      if (p.y > canvas.height + p.r) p.y = -p.r
    },
  },
  mist: {
    count: 12,
    create: (canvas) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      w: Math.random() * 200 + 100,
      h: Math.random() * 20 + 8,
      vx: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.08 + 0.02,
    }),
    draw: (ctx, p) => {
      ctx.beginPath()
      ctx.ellipse(p.x, p.y, p.w / 2, p.h / 2, 0, 0, Math.PI * 2)
      ctx.fillStyle = 'white'
      ctx.globalAlpha = p.alpha
      ctx.fill()
    },
    update: (p, canvas) => {
      p.x += p.vx
      if (p.x > canvas.width + p.w) p.x = -p.w
      if (p.x < -p.w) p.x = canvas.width + p.w
    },
  },
}

export default function Particles({ type }) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const particlesRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const config = CONFIGS[type] || CONFIGS.stars

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      particlesRef.current = Array.from({ length: config.count }, () =>
        config.create(canvas)
      )
    }

    resize()
    window.addEventListener('resize', resize)

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1
      for (const p of particlesRef.current) {
        config.draw(ctx, p)
        config.update(p, canvas)
      }
      animRef.current = requestAnimationFrame(loop)
    }

    loop()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [type])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
