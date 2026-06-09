export const CONDITION_LABELS = {
  '01d': 'Clear',
  '01n': 'Clear',
  '02d': 'Partly\nCloudy',
  '02n': 'Partly\nCloudy',
  '03d': 'Cloudy',
  '03n': 'Cloudy',
  '04d': 'Overcast',
  '04n': 'Overcast',
  '09d': 'Drizzle',
  '09n': 'Drizzle',
  '10d': 'Rain',
  '10n': 'Rain',
  '11d': 'Storm',
  '11n': 'Storm',
  '13d': 'Snow',
  '13n': 'Snow',
  '50d': 'Foggy',
  '50n': 'Foggy',
}

export const getTheme = (icon) => {
  const code = icon?.slice(0, 2) || '01'
  const isDay = icon?.endsWith('d')

  const map = {
    '01': isDay
      ? { from: '#0f0500', via: '#7c2d00', to: '#ea580c', particles: 'sunny', accent: '#fb923c', glow: 'rgba(251,146,60,0.5)', text: '#fff7ed' }
      : { from: '#020617', via: '#0f172a', to: '#1e1b4b', particles: 'stars', accent: '#818cf8', glow: 'rgba(129,140,248,0.4)', text: '#e0e7ff' },
    '02': isDay
      ? { from: '#0c1a3a', via: '#1d4ed8', to: '#38bdf8', particles: 'floating', accent: '#7dd3fc', glow: 'rgba(125,211,252,0.4)', text: '#f0f9ff' }
      : { from: '#020617', via: '#0f172a', to: '#1e2d5a', particles: 'stars', accent: '#93c5fd', glow: 'rgba(147,197,253,0.3)', text: '#dbeafe' },
    '03': { from: '#0f172a', via: '#1e293b', to: '#334155', particles: 'floating', accent: '#94a3b8', glow: 'rgba(148,163,184,0.3)', text: '#f1f5f9' },
    '04': { from: '#0a0f1a', via: '#111827', to: '#1f2937', particles: 'floating', accent: '#6b7280', glow: 'rgba(107,114,128,0.3)', text: '#e5e7eb' },
    '09': { from: '#020c1b', via: '#0c2340', to: '#1e3a5f', particles: 'rain', accent: '#60a5fa', glow: 'rgba(96,165,250,0.4)', text: '#dbeafe' },
    '10': { from: '#020c1b', via: '#0c2340', to: '#1e3a5f', particles: 'rain', accent: '#93c5fd', glow: 'rgba(147,197,253,0.45)', text: '#dbeafe' },
    '11': { from: '#000000', via: '#0d0020', to: '#1a0035', particles: 'storm', accent: '#a78bfa', glow: 'rgba(167,139,250,0.6)', text: '#ede9fe' },
    '13': { from: '#0a1628', via: '#1e3a5f', to: '#bfdbfe', particles: 'snow', accent: '#e0f2fe', glow: 'rgba(224,242,254,0.5)', text: '#0c2444' },
    '50': { from: '#0f172a', via: '#374151', to: '#6b7280', particles: 'mist', accent: '#d1d5db', glow: 'rgba(209,213,219,0.3)', text: '#f9fafb' },
  }

  return map[code] || map['01']
}

export const tempC = (c) => Math.round(c)
export const tempF = (c) => Math.round((c * 9) / 5 + 32)

export const aqiLabel = (aqi) => {
  if (aqi === null || aqi === undefined) return null
  if (aqi <= 50)  return { text: 'Good', color: '#4ade80' }
  if (aqi <= 100) return { text: 'OK', color: '#facc15' }
  if (aqi <= 150) return { text: 'Sensitive', color: '#fb923c' }
  if (aqi <= 200) return { text: 'Unhealthy', color: '#f87171' }
  if (aqi <= 300) return { text: 'Very Unhealthy', color: '#c084fc' }
  return { text: 'Hazardous', color: '#fb7185' }
}
