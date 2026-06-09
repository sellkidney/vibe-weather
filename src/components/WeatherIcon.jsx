import { motion } from 'framer-motion'

const Sun = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.circle
      cx="32" cy="32" r="12"
      fill="#FFD60A"
      animate={{ scale: [1, 1.08, 1], opacity: [1, 0.9, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.g
      animate={{ rotate: 360 }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      style={{ originX: '32px', originY: '32px' }}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        const x1 = 32 + 17 * Math.cos(rad)
        const y1 = 32 + 17 * Math.sin(rad)
        const x2 = 32 + 26 * Math.cos(rad)
        const y2 = 32 + 26 * Math.sin(rad)
        return (
          <motion.line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#FFD60A"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
          />
        )
      })}
    </motion.g>
    <motion.circle
      cx="32" cy="32" r="20"
      stroke="#FFD60A"
      strokeWidth="1.5"
      fill="none"
      opacity={0.3}
      animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
    />
  </svg>
)

const Moon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.path
      d="M 40 16 A 18 18 0 1 1 20 44 A 12 12 0 0 0 40 16 Z"
      fill="#C7D2FE"
      animate={{ opacity: [0.85, 1, 0.85] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />
    {[[48, 18, 1.5], [52, 28, 1], [44, 10, 1], [56, 22, 0.8]].map(([cx, cy, r], i) => (
      <motion.circle key={i} cx={cx} cy={cy} r={r} fill="white"
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
      />
    ))}
  </svg>
)

const Cloud = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.g
      animate={{ x: [-2, 2, -2] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="24" cy="34" r="10" fill="#94a3b8" />
      <circle cx="36" cy="30" r="13" fill="#94a3b8" />
      <circle cx="46" cy="35" r="9" fill="#94a3b8" />
      <rect x="14" y="35" width="41" height="14" rx="7" fill="#94a3b8" />
    </motion.g>
  </svg>
)

const PartlyCloudyDay = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.g
      animate={{ rotate: 360 }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      style={{ originX: '22px', originY: '22px' }}
    >
      <circle cx="22" cy="22" r="8" fill="#FFD60A" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        const x1 = 22 + 11 * Math.cos(rad), y1 = 22 + 11 * Math.sin(rad)
        const x2 = 22 + 16 * Math.cos(rad), y2 = 22 + 16 * Math.sin(rad)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFD60A" strokeWidth="2.5" strokeLinecap="round" />
      })}
    </motion.g>
    <motion.g
      animate={{ x: [-1, 1, -1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="30" cy="40" r="8" fill="#60a5fa" />
      <circle cx="40" cy="37" r="10" fill="#60a5fa" />
      <circle cx="50" cy="41" r="7" fill="#60a5fa" />
      <rect x="22" y="40" width="35" height="11" rx="5.5" fill="#60a5fa" />
    </motion.g>
  </svg>
)

const Rain = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.g animate={{ x: [-1, 1, -1] }} transition={{ duration: 4, repeat: Infinity }}>
      <circle cx="22" cy="22" r="8" fill="#475569" />
      <circle cx="32" cy="18" r="11" fill="#475569" />
      <circle cx="44" cy="22" r="9" fill="#475569" />
      <rect x="13" y="23" width="39" height="11" rx="5.5" fill="#475569" />
    </motion.g>
    {[[22, 38], [30, 42], [38, 38], [26, 46], [34, 50]].map(([x, y], i) => (
      <motion.line key={i} x1={x} y1={y} x2={x - 3} y2={y + 8} stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round"
        animate={{ y: [0, 6, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity, delay: i * 0.18, ease: 'easeIn' }}
      />
    ))}
  </svg>
)

const Snow = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.g animate={{ x: [-1, 1, -1] }} transition={{ duration: 4, repeat: Infinity }}>
      <circle cx="22" cy="22" r="8" fill="#93c5fd" />
      <circle cx="32" cy="18" r="11" fill="#93c5fd" />
      <circle cx="44" cy="22" r="9" fill="#93c5fd" />
      <rect x="13" y="23" width="39" height="11" rx="5.5" fill="#93c5fd" />
    </motion.g>
    {[[22, 38], [32, 42], [42, 38], [26, 48], [36, 50]].map(([cx, cy], i) => (
      <motion.g key={i}
        animate={{ y: [0, 8, 0], opacity: [0, 1, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
        style={{ originX: `${cx}px`, originY: `${cy}px` }}
      >
        <circle cx={cx} cy={cy} r="2.5" fill="white" opacity={0.9} />
      </motion.g>
    ))}
  </svg>
)

const Thunder = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <motion.g animate={{ x: [-1, 1, -1] }} transition={{ duration: 4, repeat: Infinity }}>
      <circle cx="22" cy="20" r="8" fill="#334155" />
      <circle cx="32" cy="16" r="11" fill="#334155" />
      <circle cx="44" cy="20" r="9" fill="#334155" />
      <rect x="13" y="21" width="39" height="11" rx="5.5" fill="#334155" />
    </motion.g>
    <motion.path
      d="M36 34 L28 46 L34 46 L28 58 L42 42 L36 42 Z"
      fill="#FFD60A"
      animate={{ opacity: [1, 0.3, 1, 0.3, 1], scale: [1, 1.05, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, times: [0, 0.1, 0.3, 0.4, 1] }}
    />
  </svg>
)

const Fog = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    {[20, 30, 40, 50].map((y, i) => (
      <motion.rect key={i}
        x="8" y={y} width="48" height="4" rx="2" fill="#94a3b8"
        animate={{ x: [0, i % 2 === 0 ? 4 : -4, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
      />
    ))}
  </svg>
)

const ICONS = {
  '01d': Sun,
  '01n': Moon,
  '02d': PartlyCloudyDay,
  '02n': Cloud,
  '03d': Cloud,
  '03n': Cloud,
  '04d': Cloud,
  '04n': Cloud,
  '09d': Rain,
  '09n': Rain,
  '10d': Rain,
  '10n': Rain,
  '11d': Thunder,
  '11n': Thunder,
  '13d': Snow,
  '13n': Snow,
  '50d': Fog,
  '50n': Fog,
}

export default function WeatherIcon({ code, size = 64 }) {
  const Icon = ICONS[code] || Sun
  return <Icon size={size} />
}
