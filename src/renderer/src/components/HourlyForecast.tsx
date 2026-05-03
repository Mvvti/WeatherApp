import type { ForecastItem } from '@/api/weather'

type HourlyForecastProps = {
  items: ForecastItem[]
}

function formatHour(timestamp: number): string {
  return new Intl.DateTimeFormat('pl-PL', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp * 1000))
}

export function HourlyForecast({ items }: HourlyForecastProps): JSX.Element {
  const visibleItems = items.slice(0, 6)

  return (
    <div className="rounded-xl bg-white/10 p-2">
      <div className="flex flex-row gap-2 overflow-x-auto">
        {visibleItems.map((item) => (
          <div key={item.dt} className="flex min-w-[48px] flex-col items-center text-xs text-white">
            <span>{formatHour(item.dt)}</span>
            <img
              src={`https://openweathermap.org/img/wn/${item.weatherIcon}.png`}
              alt={item.description}
              className="h-8 w-8"
            />
            <span>{Math.round(item.temp)}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}
