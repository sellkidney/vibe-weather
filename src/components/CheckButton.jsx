import { motion } from 'framer-motion'

export default function CheckButton({ onClick, disabled }) {
  return (
    <div className="btn-wrapper">
      <motion.div className="btn-ring btn-ring-1"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.div className="btn-ring btn-ring-2"
        animate={{ scale: [1, 1.8, 1], opacity: [0.2, 0, 0.2] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 0.5, ease: 'easeOut' }}
      />
      <motion.div className="btn-ring btn-ring-3"
        animate={{ scale: [1, 2.2, 1], opacity: [0.1, 0, 0.1] }}
        transition={{ duration: 2.8, repeat: Infinity, delay: 1, ease: 'easeOut' }}
      />

      <motion.button
        className="check-btn"
        onClick={onClick}
        disabled={disabled}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.3 }}
      >
        <motion.div
          className="btn-glow"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="btn-icon">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <motion.path
              d="M14 4 C9 4 5 7.5 5 12 C5 15 6.5 17.5 9 19 L9 22 C9 22.5 9.5 23 10 23 L18 23 C18.5 23 19 22.5 19 22 L19 19 C21.5 17.5 23 15 23 12 C23 7.5 19 4 14 4 Z"
              fill="currentColor"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <line x1="11" y1="23" x2="17" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="btn-label">Check Weather</span>
      </motion.button>
    </div>
  )
}
