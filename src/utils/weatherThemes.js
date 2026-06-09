export const getTheme = (iconCode) => {
  const isDay = iconCode?.endsWith('d')
  const code = iconCode?.slice(0, 2) || '01'

  const themes = {
    '01': isDay
      ? { from: '#FF6B35', via: '#FF9500', to: '#FFD60A', particles: 'sunny', accent: '#FFD60A', text: '#1a0a00' }
      : { from: '#0a0a2e', via: '#1a1a4e', to: '#0d0d3f', particles: 'stars', accent: '#818cf8', text: '#e0e7ff' },
    '02': isDay
      ? { from: '#1e4080', via: '#2563eb', to: '#60a5fa', particles: 'floating', accent: '#93c5fd', text: '#eff6ff' }
      : { from: '#0f172a', via: '#1e2d5a', to: '#1e3a6e', particles: 'stars', accent: '#818cf8', text: '#e0e7ff' },
    '03': { from: '#1e293b', via: '#334155', to: '#475569', particles: 'floating', accent: '#94a3b8', text: '#f1f5f9' },
    '04': { from: '#0f172a', via: '#1e293b', to: '#334155', particles: 'floating', accent: '#64748b', text: '#e2e8f0' },
    '09': { from: '#0c1445', via: '#1a3a6e', to: '#1d4ed8', particles: 'rain', accent: '#60a5fa', text: '#dbeafe' },
    '10': { from: '#0c1445', via: '#1a3066', to: '#1e40af', particles: 'rain', accent: '#93c5fd', text: '#dbeafe' },
    '11': { from: '#0a0a1a', via: '#1a0a2e', to: '#2d1b69', particles: 'storm', accent: '#a78bfa', text: '#ede9fe' },
    '13': { from: '#e8f0fe', via: '#c7d7f5', to: '#a5c0ef', particles: 'snow', accent: '#3b82f6', text: '#1e3a5f' },
    '50': { from: '#374151', via: '#6b7280', to: '#9ca3af', particles: 'mist', accent: '#d1d5db', text: '#f9fafb' },
  }

  return themes[code] || themes['01']
}

export const getConditionLabel = (description) => {
  return description
    ?.split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ') || 'Clear'
}

export const formatHour = (timestamp) => {
  const d = new Date(timestamp * 1000)
  const hours = d.getHours()
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const h = hours % 12 || 12
  return `${h} ${suffix}`
}

export const getHourLabel = (timestamp, index) => {
  if (index === 0) return 'Now'
  return formatHour(timestamp)
}

export const tempDisplay = (celsius) => {
  const f = Math.round((celsius * 9) / 5 + 32)
  return { c: Math.round(celsius), f }
}
