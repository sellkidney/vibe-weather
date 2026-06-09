import { motion } from 'framer-motion'
import { CONDITION_LABELS, getTheme, tempC, tempF, aqiLabel } from '../utils/weatherThemes'

export default function WeatherScene({ weather, onReset }) {
  const theme = getTheme(weather.icon)
  const label = CONDITION_LABELS[weather.icon] || 'Clear'
  const lines = label.split('\n')
  const hasTemp = weather.temp !== null && weather.temp !== undefined && !isNaN(weather.temp)
  const c = hasTemp ? tempC(weather.temp) : null
  const f = hasTemp ? tempF(weather.temp) : null
  const aqi = aqiLabel(weather.aqi)

  return (
    <motion.div
      className="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ color: theme.text }}
    >
      {/* Header */}
      <motion.div
        className="scene-header"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="scene-logo">vibe weather</div>
        <div className="scene-location">
          {weather.city}{weather.country ? `, ${weather.country}` : ''}
        </div>
        <motion.button
          className="scene-refresh"
          onClick={onReset}
          whileHover={{ scale: 1.15, rotate: 30 }}
          whileTap={{ scale: 0.9 }}
          style={{ color: theme.text }}
        >
          ↺
        </motion.button>
      </motion.div>

      {/* Main content */}
      <div className="scene-body">
        {/* Condition label — the hero */}
        <motion.div
          className="scene-condition"
          initial={{ opacity: 0, scale: 0.7, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, type: 'spring', stiffness: 90, damping: 18 }}
          style={{ '--glow': theme.glow, '--accent': theme.accent }}
        >
          {lines.map((line, i) => (
            <div key={i} className="scene-condition-line">{line}</div>
          ))}
        </motion.div>

        {/* Timeframe */}
        <motion.div
          className="scene-timeframe"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          style={{ color: theme.accent }}
        >
          next 2–3 hours
        </motion.div>

        {/* Temperature */}
        {hasTemp && (
          <motion.div
            className="scene-temp"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
          >
            {c}°C <span className="scene-temp-sep">/</span> {f}°F
          </motion.div>
        )}

        {/* Details row */}
        <motion.div
          className="scene-details"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ '--accent': theme.accent }}
        >
          {weather.feelsLike !== null && weather.feelsLike !== undefined && !isNaN(weather.feelsLike) && (
            <span>Feels {tempC(weather.feelsLike)}°</span>
          )}
          {weather.windSpeed > 0 && (
            <span>{Math.round(weather.windSpeed)} km/h wind</span>
          )}
          {weather.pop > 10 && (
            <span>{Math.round(weather.pop)}% rain</span>
          )}
          {aqi && (
            <span style={{ color: aqi.color }}>AQI {weather.aqi} · {aqi.text}</span>
          )}
        </motion.div>
      </div>

      {/* Bottom credit */}
      <motion.div
        className="scene-credit"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ delay: 1 }}
      >
        Open-Meteo · OSM
      </motion.div>
    </motion.div>
  )
}
