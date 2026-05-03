import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchWeather, type ForecastData, type WeatherData } from '@/api/weather'

type Units = 'metric' | 'imperial'

type UseWeatherResult = {
  weather: WeatherData | null
  forecast: ForecastData | null
  loading: boolean
  error: string | null
  refresh: () => void
}

type ElectronAPI = {
  onRefreshWeather?: (callback: () => void) => () => void
}

export function useWeather(
  city: string,
  units: Units,
  refreshMinutes: number,
): UseWeatherResult {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const refreshTokenRef = useRef<number>(0)

  const loadWeather = useCallback(async () => {
    const normalizedCity = city.trim()

    if (!normalizedCity) {
      setWeather(null)
      setForecast(null)
      setError('City is required')
      setLoading(false)
      return
    }

    refreshTokenRef.current += 1
    const token = refreshTokenRef.current

    setLoading(true)
    setError(null)

    try {
      const { current, forecast: forecastData } = await fetchWeather(normalizedCity, units)

      if (refreshTokenRef.current !== token) {
        return
      }

      setWeather(current)
      setForecast(forecastData)
    } catch (unknownError) {
      if (refreshTokenRef.current !== token) {
        return
      }

      setWeather(null)
      setForecast(null)

      if (unknownError instanceof Error) {
        setError(unknownError.message)
      } else {
        setError('Failed to fetch weather data')
      }
    } finally {
      if (refreshTokenRef.current === token) {
        setLoading(false)
      }
    }
  }, [city, units])

  useEffect(() => {
    void loadWeather()
  }, [loadWeather])

  useEffect(() => {
    const intervalMs = Math.max(1, refreshMinutes) * 60 * 1000

    const intervalId = window.setInterval(() => {
      void loadWeather()
    }, intervalMs)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [loadWeather, refreshMinutes])

  const refresh = useCallback(() => {
    void loadWeather()
  }, [loadWeather])

  useEffect(() => {
    const maybeElectronAPI = (window as Window & { electronAPI?: ElectronAPI }).electronAPI

    if (!maybeElectronAPI?.onRefreshWeather) {
      return
    }

    const unsubscribe = maybeElectronAPI.onRefreshWeather(() => {
      refresh()
    })

    return () => {
      unsubscribe()
    }
  }, [refresh])

  return {
    weather,
    forecast,
    loading,
    error,
    refresh,
  }
}
