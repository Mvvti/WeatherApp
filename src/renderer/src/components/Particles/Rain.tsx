import { useMemo } from 'react'

type RainDrop = {
  left: number
  width: number
  height: number
  duration: number
  delay: number
}

const DROP_COUNT = 40

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

export function Rain(): JSX.Element {
  const drops = useMemo<RainDrop[]>(() => {
    return Array.from({ length: DROP_COUNT }, () => ({
      left: randomInRange(0, 100),
      width: randomInRange(1, 2),
      height: randomInRange(15, 25),
      duration: randomInRange(0.6, 1.2),
      delay: randomInRange(0, 2),
    }))
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>
        {`
          @keyframes rain-fall {
            from { transform: translateY(-30px); }
            to { transform: translateY(460px); }
          }
        `}
      </style>

      {drops.map((drop, index) => (
        <div
          key={`rain-drop-${index}`}
          className="absolute"
          style={{
            left: `${drop.left}%`,
            top: 0,
            width: `${drop.width}px`,
            height: `${drop.height}px`,
            background: 'rgba(174, 214, 241, 0.6)',
            animationName: 'rain-fall',
            animationDuration: `${drop.duration}s`,
            animationDelay: `${drop.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
          }}
        />
      ))}
    </div>
  )
}