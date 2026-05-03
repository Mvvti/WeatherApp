import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clouds } from '@/components/Particles/Clouds'
import { Lightning } from '@/components/Particles/Lightning'
import { Rain } from '@/components/Particles/Rain'
import { Snow } from '@/components/Particles/Snow'

type AnimatedBackgroundProps = {
  condition: string
  children: React.ReactNode
  className?: string
}

type Star = {
  top: number
  left: number
  delay: number
  duration: number
}

function getGradientClass(condition: string): string {
  switch (condition) {
    case 'clear':
      return 'bg-gradient-to-b from-sky-400/50 to-blue-500/50'
    case 'night':
      return 'bg-gradient-to-b from-slate-900/70 to-indigo-950/70'
    case 'cloudy':
      return 'bg-gradient-to-b from-slate-400/55 to-slate-600/55'
    case 'rain':
      return 'bg-gradient-to-b from-slate-600/65 to-slate-800/65'
    case 'drizzle':
      return 'bg-gradient-to-b from-slate-500/60 to-slate-700/60'
    case 'thunderstorm':
      return 'bg-gradient-to-b from-slate-800/70 to-gray-900/70'
    case 'snow':
      return 'bg-gradient-to-b from-slate-200/55 to-blue-100/55'
    case 'fog':
      return 'bg-gradient-to-b from-gray-300/55 to-gray-500/55'
    default:
      return 'bg-gradient-to-b from-blue-900/60 to-indigo-900/60'
  }
}

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

export function AnimatedBackground({ condition, children, className }: AnimatedBackgroundProps): JSX.Element {
  const gradientClass = getGradientClass(condition)

  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 12 }, () => ({
      top: randomInRange(6, 70),
      left: randomInRange(4, 96),
      delay: randomInRange(0, 3),
      duration: randomInRange(2, 4.5),
    }))
  }, [])

  const showRain = condition === 'rain' || condition === 'drizzle'
  const showClouds = condition === 'cloudy' || condition === 'drizzle'
  const showSnow = condition === 'snow'
  const showLightning = condition === 'thunderstorm'
  const showSun = condition === 'clear'
  const showFog = condition === 'fog'
  const showNightStars = condition === 'night'

  return (
    <div className={`relative h-full w-full overflow-hidden${className ? ` ${className}` : ''}`}>

      {showSun ? (
        <motion.div
          className="pointer-events-none absolute right-4 top-4 h-20 w-20 rounded-full bg-yellow-300/40 blur-xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      ) : null}

      {showFog ? (
        <>
          <motion.div
            className="pointer-events-none absolute left-[-10%] top-[30%] h-20 w-[75%] rounded-full bg-white/20 blur-lg"
            animate={{ opacity: [0.2, 0.5, 0.2], x: [0, 16, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute right-[-12%] top-[55%] h-24 w-[80%] rounded-full bg-white/20 blur-lg"
            animate={{ opacity: [0.2, 0.5, 0.2], x: [0, -18, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      ) : null}

      {showNightStars
        ? stars.map((star, index) => (
            <motion.div
              key={`night-star-${index}`}
              className="pointer-events-none absolute h-[2px] w-[2px] rounded-full bg-white"
              style={{ top: `${star.top}%`, left: `${star.left}%` }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: star.duration,
                delay: star.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))
        : null}

      {showClouds ? <Clouds /> : null}
      {showRain ? <Rain /> : null}
      {showSnow ? <Snow /> : null}
      {showLightning ? <Lightning /> : null}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
