import type { WeatherData } from '@/api/weather'

type WeatherMainProps = {
  weather: WeatherData
  units: 'metric' | 'imperial'
  onOpenForecast?: () => void
}

function capitalizeFirstLetter(value: string): string {
  if (!value) return value
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp * 1000)
  const time = new Intl.DateTimeFormat('pl-PL', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
  const datePart = new Intl.DateTimeFormat('pl-PL', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date)

  return `${time} · ${datePart}`
}

function formatUnit(units: 'metric' | 'imperial'): string {
  return units === 'metric' ? 'C' : 'F'
}

export function WeatherMain({
  weather,
  units,
  onOpenForecast,
}: WeatherMainProps): JSX.Element {
  return (
    <section
      className={`flex flex-1 min-h-0 w-full flex-col overflow-hidden px-5 py-4 text-white ${
        onOpenForecast ? 'cursor-pointer [-webkit-app-region:no-drag]' : ''
      }`}
      onClick={onOpenForecast}
      role={onOpenForecast ? 'button' : undefined}
      tabIndex={onOpenForecast ? 0 : undefined}
      onKeyDown={
        onOpenForecast
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onOpenForecast()
              }
            }
          : undefined
      }
    >
      <div className="mt-4 text-center">
        <img
          src={`https://openweathermap.org/img/wn/${weather.weatherIcon}@2x.png`}
          alt={weather.description}
          className="mx-auto h-24 w-24 drop-shadow-lg"
        />

        <div className="mt-1 flex items-start justify-center">
          <span className="text-8xl font-extralight leading-none text-white">
            {Math.round(weather.temp)}
          </span>
          <span className="mt-2 text-3xl font-light leading-none text-white">
            &deg;{formatUnit(units)}
          </span>
        </div>

        <p className="mt-1 text-xs text-white/60">
          Odczuwalnie {Math.round(weather.feelsLike)}&deg;{formatUnit(units)}
        </p>
        <p className="mt-1 text-lg font-light text-white/80">
          {capitalizeFirstLetter(weather.description)}
        </p>
      </div>
    </section>
  )
}
