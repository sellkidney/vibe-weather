import { useEffect, useRef } from 'react'

const CONFIGS = {
  sunny: {
    count: 55,
    init: (w, h) => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4, vy: -(Math.random() * 0.8 + 0.3),
      alpha: Math.random() * 0.7 + 0.2,
      hue: 30 + Math.random() * 30,
    }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `hsl(${p.hue}, 100%, 65%)`; ctx.globalAlpha = p.alpha; ctx.fill()
    },
    tick(p, w, h) {
      p.x += p.vx; p.y += p.vy; p.alpha -= 0.003
      if (p.alpha <= 0 || p.y < 0) { p.x = Math.random() * w; p.y = h + 4; p.alpha = Math.random() * 0.7 + 0.2 }
    },
  },
  stars: {
    count: 80,
    init: (w, h) => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.2, phase: Math.random() * Math.PI * 2, speed: 0.008 + Math.random() * 0.015 }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'white'; ctx.globalAlpha = 0.25 + Math.sin(p.phase) * 0.35; ctx.fill()
    },
    tick(p) { p.phase += p.speed },
  },
  rain: {
    count: 120,
    init: (w, h) => ({
      x: Math.random() * w, y: Math.random() * h,
      len: Math.random() * 18 + 8, speed: Math.random() * 8 + 10,
      alpha: Math.random() * 0.5 + 0.25, width: Math.random() * 0.8 + 0.5,
    }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2.5, p.y + p.len)
      ctx.strokeStyle = '#93c5fd'; ctx.globalAlpha = p.alpha; ctx.lineWidth = p.width; ctx.stroke()
    },
    tick(p, w, h) {
      p.y += p.speed; p.x -= 1.5
      if (p.y > h + p.len) { p.y = -p.len; p.x = Math.random() * w }
    },
  },
  snow: {
    count: 70,
    init: (w, h) => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 3.5 + 1, speed: Math.random() * 1.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.6, drift: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.7 + 0.3,
    }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'white'; ctx.globalAlpha = p.alpha; ctx.fill()
    },
    tick(p, w, h) {
      p.drift += 0.018; p.x += p.vx + Math.sin(p.drift) * 0.5; p.y += p.speed
      if (p.y > h + 5) { p.y = -5; p.x = Math.random() * w }
    },
  },
  storm: {
    count: 150,
    init: (w, h) => ({
      x: Math.random() * w, y: Math.random() * h,
      len: Math.random() * 22 + 10, speed: Math.random() * 14 + 14,
      alpha: Math.random() * 0.45 + 0.2, width: Math.random() + 0.5,
    }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 4, p.y + p.len)
      ctx.strokeStyle = '#a5b4fc'; ctx.globalAlpha = p.alpha; ctx.lineWidth = p.width; ctx.stroke()
    },
    tick(p, w, h) {
      p.y += p.speed; p.x -= 3
      if (p.y > h + p.len) { p.y = -p.len; p.x = Math.random() * w }
    },
  },
  floating: {
    count: 18,
    init: (w, h) => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 40 + 20, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.05 + 0.02,
    }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'white'; ctx.globalAlpha = p.alpha; ctx.fill()
    },
    tick(p, w, h) {
      p.x += p.vx; p.y += p.vy
      if (p.x < -p.r) p.x = w + p.r; if (p.x > w + p.r) p.x = -p.r
      if (p.y < -p.r) p.y = h + p.r; if (p.y > h + p.r) p.y = -p.r
    },
  },
  mist: {
    count: 10,
    init: (w, h) => ({
      x: Math.random() * w, y: Math.random() * h,
      w2: Math.random() * 250 + 120, h2: Math.random() * 18 + 8,
      vx: (Math.random() - 0.5) * 0.35, alpha: Math.random() * 0.07 + 0.02,
    }),
    draw(ctx, p) {
      ctx.beginPath(); ctx.ellipse(p.x, p.y, p.w2 / 2, p.h2 / 2, 0, 0, Math.PI * 2)
      ctx.fillStyle = 'white'; ctx.globalAlpha = p.alpha; ctx.fill()
    },
    tick(p, w) {
      p.x += p.vx
      if (p.x > w + p.w2) p.x = -p.w2; if (p.x < -p.w2) p.x = w + p.w2
    },
  },
}

export default function Particles({ type }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ particles: [], anim: null })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const cfg = CONFIGS[type] || CONFIGS.stars
    const state = stateRef.current

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      state.particles = Array.from({ length: cfg.count }, () => cfg.init(canvas.width, canvas.height))
    }
    resize()
    window.addEventListener('resize', resize)

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalAlpha = 1
      for (const p of state.particles) { cfg.draw(ctx, p); cfg.tick(p, canvas.width, canvas.height) }
      state.anim = requestAnimationFrame(loop)
    }
    loop()

    return () => { cancelAnimationFrame(state.anim); window.removeEventListener('resize', resize) }
  }, [type])

  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }} />
}
