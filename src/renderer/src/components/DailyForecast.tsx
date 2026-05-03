import type { ForecastItem } from '@/api/weather'

type DailyForecastProps = {
  items: ForecastItem[]
}

function capitalize(value: string): string {
  if (!value) {
    return value
  }

  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

function formatWeekday(timestamp: number): string {
  const day = new Intl.DateTimeFormat('pl-PL', {
    weekday: 'long',
  }).format(new Date(timestamp * 1000))

  return capitalize(day)
}

export function DailyForecast({ items }: DailyForecastProps): JSX.Element {
  const visibleItems = items.slice(0, 5)

  return (
    <div className="rounded-xl bg-white/10 p-3">
      <div className="flex flex-col gap-1">
        {visibleItems.map((item) => (
          <div key={item.dt} className="flex flex-row items-center justify-between text-sm text-white">
            <span>{formatWeekday(item.dt)}</span>
            <div className="flex items-center gap-2">
              <img
                src={`https://openweathermap.org/img/wn/${item.weatherIcon}.png`}
                alt={item.description}
                className="h-7 w-7"
              />
              <span>{Math.round(item.temp)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
