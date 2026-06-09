import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CheckButton from './components/CheckButton'
import WeatherDisplay from './components/WeatherDisplay'
import Particles from './components/Particles'
import { useWeather } from './hooks/useWeather'
import { getTheme } from './utils/weatherThemes'

export default function App() {
  const [phase, setPhase] = useState('idle') // idle | loading | ready | error
  const { weather, fetchWeather, error } = useWeather()

  const theme = weather ? getTheme(weather.current) : null

  const handleCheck = async () => {
    setPhase('loading')
    try {
      await fetchWeather()
      setPhase('ready')
    } catch {
      setPhase('error')
    }
  }

  const handleReset = () => {
    setPhase('idle')
  }

  const bgStyle = theme
    ? { background: `linear-gradient(160deg, ${theme.from} 0%, ${theme.via || theme.to} 50%, ${theme.to} 100%)` }
    : {}

  return (
    <div
      className="app"
      style={bgStyle}
    >
      <AnimatePresence>
        {phase !== 'idle' && theme && (
          <motion.div
            key="particles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            <Particles type={theme.particles} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div
            key="idle"
            className="screen idle-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              className="logo"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="logo-vibe">vibe</span>
              <span className="logo-weather">weather</span>
            </motion.div>

            <motion.p
              className="tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Tap to feel what's coming
            </motion.p>

            <CheckButton onClick={handleCheck} />
          </motion.div>
        )}

        {phase === 'loading' && (
          <motion.div
            key="loading"
            className="screen loading-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <div className="loader-wrap">
              <motion.div
                className="loader-ring loader-ring-outer"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="loader-ring loader-ring-middle"
                animate={{ rotate: -360 }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="loader-ring loader-ring-inner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="loader-pulse"
                animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
            <motion.p
              className="loading-text"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              Reading the skies…
            </motion.p>
          </motion.div>
        )}

        {phase === 'ready' && weather && (
          <motion.div
            key="ready"
            className="screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <WeatherDisplay weather={weather} onReset={handleReset} />
          </motion.div>
        )}

        {phase === 'error' && (
          <motion.div
            key="error"
            className="screen error-screen"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="error-icon">⚠️</div>
            <div className="error-msg">{error || 'Something went wrong.'}</div>
            <motion.button
              className="retry-btn"
              onClick={handleReset}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
