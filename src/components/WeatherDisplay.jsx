import { motion } from 'framer-motion'
import HourlyCard from './HourlyCard'
import WeatherIcon from './WeatherIcon'
import { getTheme } from '../utils/weatherThemes'

export default function WeatherDisplay({ weather, onReset }) {
  const theme = getTheme(weather.current)

  return (
    <motion.div
      className="weather-display"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="weather-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6, type: 'spring' }}
      >
        <motion.button
          className="back-btn"
          onClick={onReset}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
        >
          ← Back
        </motion.button>

        <div className="header-location">
          <motion.div
            className="header-icon"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 180 }}
          >
            <WeatherIcon code={weather.current} size={52} />
          </motion.div>
          <div>
            <motion.div
              className="header-city"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
            >
              {weather.city}
              {weather.country && <span className="header-country"> {weather.country}</span>}
            </motion.div>
            <motion.div
              className="header-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              Next {weather.slots.length * 3} hours
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="cards-container">
        {weather.slots.map((slot, i) => (
          <HourlyCard key={slot.dt} slot={slot} index={i} theme={theme} />
        ))}
      </div>

      <motion.div
        className="powered-by"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Powered by Open-Meteo · OSM
      </motion.div>
    </motion.div>
  )
}
