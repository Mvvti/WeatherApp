import { useMemo } from 'react'

type Cloud = {
  top: number
  width: number
  opacity: number
  duration: number
  delay: number
  fromX: number
  toX: number
  scaleY: number
}

const CLOUD_COUNT = 5

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

export function Clouds(): JSX.Element {
  const clouds = useMemo<Cloud[]>(() => {
    return Array.from({ length: CLOUD_COUNT }, (_, index) => {
      const driftRight = index % 2 === 0

      return {
        top: randomInRange(10, 70),
        width: randomInRange(60, 140),
        opacity: randomInRange(0.15, 0.3),
        duration: randomInRange(20, 40),
        delay: randomInRange(0, 10),
        fromX: driftRight ? -200 : 400,
        toX: driftRight ? 400 : -220,
        scaleY: randomInRange(0.78, 1.05),
      }
    })
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>
        {`
          @keyframes cloud-drift {
            from {
              transform: translateX(var(--cloud-from-x)) scaleY(var(--cloud-scale-y));
            }
            to {
              transform: translateX(var(--cloud-to-x)) scaleY(var(--cloud-scale-y));
            }
          }
        `}
      </style>

      {clouds.map((cloud, index) => (
        <div
          key={`cloud-${index}`}
          className="absolute"
          style={{
            top: `${cloud.top}%`,
            width: `${cloud.width}px`,
            opacity: cloud.opacity,
            ['--cloud-from-x' as string]: `${cloud.fromX}px`,
            ['--cloud-to-x' as string]: `${cloud.toX}px`,
            ['--cloud-scale-y' as string]: `${cloud.scaleY}`,
            animationName: 'cloud-drift',
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
          }}
        >
          <svg viewBox="0 0 200 80" className="h-auto w-full" aria-hidden="true">
            <ellipse cx="100" cy="50" rx="80" ry="25" fill="white" />
            <ellipse cx="70" cy="40" rx="45" ry="30" fill="white" />
            <ellipse cx="130" cy="38" rx="38" ry="28" fill="white" />
            <ellipse cx="100" cy="30" rx="50" ry="28" fill="white" />
          </svg>
        </div>
      ))}
    </div>
  )
}
