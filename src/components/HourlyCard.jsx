import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'
import { getHourLabel, tempDisplay } from '../utils/weatherThemes'

const WindArrow = ({ deg }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" style={{ transform: `rotate(${deg}deg)`, display: 'inline-block' }}>
    <path d="M6 1 L9 10 L6 8 L3 10 Z" fill="currentColor" opacity={0.8} />
  </svg>
)

export default function HourlyCard({ slot, index, theme }) {
  const { c, f } = tempDisplay(slot.temp)
  const feelsLike = tempDisplay(slot.feelsLike)

  return (
    <motion.div
      className="hourly-card"
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={{
        delay: index * 0.12,
        duration: 0.55,
        type: 'spring',
        stiffness: 120,
        damping: 20,
      }}
      style={{ '--accent': theme?.accent || '#fff' }}
    >
      <div className="card-time">{getHourLabel(slot.dt, index)}</div>

      <div className="card-icon">
        <WeatherIcon code={slot.icon} size={56} />
      </div>

      <div className="card-temp">
        {c}°<span className="card-temp-unit">C</span>
        <span className="card-temp-alt"> / {f}°F</span>
      </div>

      <div className="card-desc">{slot.description}</div>

      <div className="card-meta">
        <div className="card-meta-item">
          <span className="meta-icon">💧</span>
          <span>{slot.humidity}%</span>
        </div>
        <div className="card-meta-item">
          <span className="meta-icon">
            <WindArrow deg={slot.windDeg || 0} />
          </span>
          <span>{Math.round(slot.windSpeed)} km/h</span>
        </div>
        {slot.pop > 0 && (
          <div className="card-meta-item">
            <span className="meta-icon">🌧</span>
            <span>{Math.round(slot.pop)}%</span>
          </div>
        )}
      </div>

      <div className="card-feels">Feels like {feelsLike.c}°C</div>
    </motion.div>
  )
}
