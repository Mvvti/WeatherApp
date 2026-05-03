import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function randomDelayMs(): number {
  return Math.floor((Math.random() * 5 + 3) * 1000)
}

export function Lightning(): JSX.Element {
  const [visible, setVisible] = useState<boolean>(false)
  const flashTimeoutRef = useRef<number | null>(null)
  const nextStrikeTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    let active = true

    const clearTimers = () => {
      if (flashTimeoutRef.current !== null) {
        window.clearTimeout(flashTimeoutRef.current)
      }
      if (nextStrikeTimeoutRef.current !== null) {
        window.clearTimeout(nextStrikeTimeoutRef.current)
      }
    }

    const scheduleStrike = () => {
      nextStrikeTimeoutRef.current = window.setTimeout(() => {
        if (!active) {
          return
        }

        setVisible(true)

        flashTimeoutRef.current = window.setTimeout(() => {
          if (!active) {
            return
          }

          setVisible(false)
          scheduleStrike()
        }, 300)
      }, randomDelayMs())
    }

    scheduleStrike()

    return () => {
      active = false
      clearTimers()
    }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-white/30"
        animate={{ opacity: visible ? [0, 1, 0] : 0 }}
        transition={{ duration: 0.1, ease: 'easeOut' }}
      />

      <motion.svg
        viewBox="0 0 100 180"
        className="absolute left-1/2 top-1/2 h-40 w-24 -translate-x-1/2 -translate-y-1/2"
        initial={false}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.85 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <path
          d="M58 5 L25 92 H52 L40 175 L78 86 H52 Z"
          fill="#fff8b3"
          stroke="#fffef2"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  )
}