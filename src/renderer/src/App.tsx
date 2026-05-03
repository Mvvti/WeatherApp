import { AnimatedBackground } from '@/components/AnimatedBackground'
import { ForecastView } from '@/components/ForecastView'
import { WeatherMain } from '@/components/WeatherMain'
import { useWeather } from '@/hooks/useWeather'
import { useSettingsStore } from '@/store/settingsStore'
import { getWeatherCondition } from '@/utils/weatherMapper'

type ElectronAPI = {
  openForecast?: () => void
}

function App(): JSX.Element {
  const isForecastWindow = window.location.hash === '#forecast'

  if (isForecastWindow) {
    return <ForecastView />
  }

  const city = useSettingsStore((state) => state.city)
  const units = useSettingsStore((state) => state.units)
  const refreshMinutes = useSettingsStore((state) => state.refreshMinutes)

  const { weather, loading, error } = useWeather(city, units, refreshMinutes)

  const condition = weather
    ? getWeatherCondition(weather.weatherCode, weather.weatherIcon)
    : 'clear'

  const maybeElectronAPI = (window as Window & { electronAPI?: ElectronAPI }).electronAPI
  const openForecast = maybeElectronAPI?.openForecast
    ? () => {
        maybeElectronAPI.openForecast?.()
      }
    : undefined

  return (
    <main className="h-full w-full overflow-hidden [-webkit-app-region:drag]">
      <AnimatedBackground condition={condition}>
        <div className="flex h-full w-full flex-col p-2">
          {loading ? (
            <div className="flex flex-1 items-center justify-center text-white">Ładowanie...</div>
          ) : null}

          {error ? (
            <div className="flex flex-1 items-center justify-center p-4 text-center text-red-300">{error}</div>
          ) : null}

          {!loading && !error && weather ? (
            <WeatherMain weather={weather} units={units} onOpenForecast={openForecast} />
          ) : null}
        </div>
      </AnimatedBackground>
    </main>
  )
}

export default App
