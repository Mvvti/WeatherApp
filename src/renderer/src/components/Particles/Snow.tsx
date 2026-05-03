import { useMemo } from 'react'

type Snowflake = {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

const FLAKE_COUNT = 35

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

export function Snow(): JSX.Element {
  const flakes = useMemo<Snowflake[]>(() => {
    return Array.from({ length: FLAKE_COUNT }, () => ({
      left: randomInRange(0, 100),
      size: randomInRange(4, 10),
      duration: randomInRange(3, 7),
      delay: randomInRange(0, 5),
      drift: randomInRange(8, 20),
      opacity: randomInRange(0.6, 0.95),
    }))
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>
        {`
          @keyframes snow-fall {
            0% { transform: translate3d(0, -10px, 0); }
            25% { transform: translate3d(calc(var(--drift) * -1), 100px, 0); }
            50% { transform: translate3d(var(--drift), 220px, 0); }
            75% { transform: translate3d(calc(var(--drift) * -1), 330px, 0); }
            100% { transform: translate3d(0, 440px, 0); }
          }
        `}
      </style>

      {flakes.map((flake, index) => (
        <div
          key={`snow-flake-${index}`}
          className="absolute rounded-full"
          style={{
            left: `${flake.left}%`,
            top: 0,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            background: `rgba(255, 255, 255, ${flake.opacity})`,
            ['--drift' as string]: `${flake.drift}px`,
            animationName: 'snow-fall',
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
          }}
        />
      ))}
    </div>
  )
}