import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CheckButton from './components/CheckButton'
import WeatherScene from './components/WeatherScene'
import Particles from './components/Particles'
import { useWeather } from './hooks/useWeather'
import { getTheme } from './utils/weatherThemes'

export default function App() {
  const [phase, setPhase] = useState('idle')
  const { weather, fetchWeather, error } = useWeather()
  const theme = weather ? getTheme(weather.icon) : null

  const handleCheck = async () => {
    setPhase('loading')
    try { await fetchWeather(); setPhase('ready') }
    catch { setPhase('error') }
  }

  const bgStyle = theme
    ? { background: `linear-gradient(175deg, ${theme.from} 0%, ${theme.via || theme.to} 55%, ${theme.to} 100%)` }
    : {}

  return (
    <div className="app" style={bgStyle}>
      <AnimatePresence>
        {phase !== 'idle' && theme && (
          <motion.div key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            <Particles type={theme.particles} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div key="idle" className="screen idle-screen"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 0.4 }}>
            <motion.div className="logo" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <span className="logo-vibe">vibe</span><span className="logo-weather">weather</span>
            </motion.div>
            <motion.p className="tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
              what's the sky doing right now?
            </motion.p>
            <CheckButton onClick={handleCheck} />
          </motion.div>
        )}

        {phase === 'loading' && (
          <motion.div key="loading" className="screen loading-screen"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <div className="loader-wrap">
              <motion.div className="loader-ring loader-ring-outer" animate={{ rotate: 360 }} transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="loader-ring loader-ring-middle" animate={{ rotate: -360 }} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }} />
              <motion.div className="loader-pulse" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.4, repeat: Infinity }} />
            </div>
            <motion.p className="loading-text" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.8, repeat: Infinity }}>
              reading the sky…
            </motion.p>
          </motion.div>
        )}

        {phase === 'ready' && weather && (
          <motion.div key="ready" className="screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <WeatherScene weather={weather} onReset={() => setPhase('idle')} />
          </motion.div>
        )}

        {phase === 'error' && (
          <motion.div key="error" className="screen error-screen"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="error-icon">⚠️</div>
            <div className="error-msg">{error || 'Something went wrong.'}</div>
            <motion.button className="retry-btn" onClick={() => setPhase('idle')}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Try again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
