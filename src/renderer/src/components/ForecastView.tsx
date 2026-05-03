import { AnimatedBackground } from '@/components/AnimatedBackground'
import { DailyForecast } from '@/components/DailyForecast'
import { HourlyForecast } from '@/components/HourlyForecast'
import { useWeather } from '@/hooks/useWeather'
import { useSettingsStore } from '@/store/settingsStore'
import { getWeatherCondition } from '@/utils/weatherMapper'

export function ForecastView(): JSX.Element {
  const city = useSettingsStore((state) => state.city)
  const units = useSettingsStore((state) => state.units)
  const refreshMinutes = useSettingsStore((state) => state.refreshMinutes)

  const { weather, forecast, loading, error } = useWeather(city, units, refreshMinutes)

  const condition = weather
    ? getWeatherCondition(weather.weatherCode, weather.weatherIcon)
    : 'clear'

  return (
    <AnimatedBackground condition={condition} className="bg-slate-900">
    <main className="flex h-full w-full flex-col p-4 text-white">
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.25em] text-white/60">Prognoza</p>
        <h1 className="mt-1 text-2xl font-semibold">{city}</h1>
      </div>

      {loading ? (
        <div className="flex flex-1 items-center justify-center text-white/80">Ładowanie prognozy...</div>
      ) : null}

      {error ? (
        <div className="flex flex-1 items-center justify-center text-center text-red-300">{error}</div>
      ) : null}

      {!loading && !error && forecast ? (
        <div className="flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto">
          <section>
            <h2 className="mb-2 text-sm font-medium text-white/80">Najbliższe godziny</h2>
            <HourlyForecast items={forecast.hourly} />
          </section>

          <section>
            <h2 className="mb-2 text-sm font-medium text-white/80">Najbliższe dni</h2>
            <DailyForecast items={forecast.daily} />
          </section>
        </div>
      ) : null}
    </main>
    </AnimatedBackground>
  )
}
