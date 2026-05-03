export interface WeatherData {
  city: string
  country: string
  temp: number
  feelsLike: number
  description: string
  weatherCode: number
  weatherIcon: string
  humidity: number
  windSpeed: number
  pressure: number
  dt: number
}

export interface ForecastItem {
  dt: number
  temp: number
  weatherCode: number
  weatherIcon: string
  description: string
}

export interface ForecastData {
  hourly: ForecastItem[]
  daily: ForecastItem[]
}

type Units = 'metric' | 'imperial'

type OpenWeatherResponse = {
  cod?: number | string
  message?: string
}

type CurrentWeatherApiResponse = OpenWeatherResponse & {
  name: string
  dt: number
  sys: {
    country: string
  }
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
  }
  wind: {
    speed: number
  }
  weather: Array<{
    id: number
    description: string
    icon: string
  }>
}

type ForecastApiItem = {
  dt: number
  main: {
    temp: number
  }
  weather: Array<{
    id: number
    description: string
    icon: string
  }>
}

type ForecastApiResponse = OpenWeatherResponse & {
  list: ForecastApiItem[]
}

type GeoApiResponseItem = {
  name: string
  country: string
  lat: number
  lon: number
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

function assertWeatherItem(
  weather: Array<{ id: number; description: string; icon: string }>,
): { id: number; description: string; icon: string } {
  const first = weather[0]
  if (!first) {
    throw new Error('Weather data is missing in API response')
  }
  return first
}

function normalizeApiError(data: OpenWeatherResponse): string | null {
  if (typeof data.cod === 'number' && data.cod >= 400) {
    return data.message ?? 'OpenWeatherMap request failed'
  }

  if (typeof data.cod === 'string' && data.cod !== '200') {
    return data.message ?? 'OpenWeatherMap request failed'
  }

  return null
}

export async function fetchCurrentWeather(
  city: string,
  apiKey: string,
  units: Units,
): Promise<WeatherData> {
  const params = new URLSearchParams({
    q: city,
    appid: apiKey,
    units,
  })
  params.append('lang', 'pl')

  const data = await fetchJson<CurrentWeatherApiResponse>(
    `https://api.openweathermap.org/data/2.5/weather?${params.toString()}`,
  )

  const apiError = normalizeApiError(data)
  if (apiError) {
    throw new Error(apiError)
  }

  const weather = assertWeatherItem(data.weather)

  return {
    city: data.name,
    country: data.sys.country,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    description: weather.description,
    weatherCode: weather.id,
    weatherIcon: weather.icon,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    pressure: data.main.pressure,
    dt: data.dt,
  }
}

export async function fetchForecast(
  city: string,
  apiKey: string,
  units: Units,
): Promise<ForecastData> {
  const params = new URLSearchParams({
    q: city,
    appid: apiKey,
    units,
  })
  params.append('lang', 'pl')

  const data = await fetchJson<ForecastApiResponse>(
    `https://api.openweathermap.org/data/2.5/forecast?${params.toString()}`,
  )

  const apiError = normalizeApiError(data)
  if (apiError) {
    throw new Error(apiError)
  }

  const mappedItems: ForecastItem[] = data.list.map((item) => {
    const weather = assertWeatherItem(item.weather)

    return {
      dt: item.dt,
      temp: item.main.temp,
      weatherCode: weather.id,
      weatherIcon: weather.icon,
      description: weather.description,
    }
  })

  const hourly = mappedItems.slice(0, 8)

  const dailyMap = new Map<string, ForecastItem>()
  for (const item of mappedItems) {
    const dayKey = new Date(item.dt * 1000).toISOString().slice(0, 10)
    if (!dailyMap.has(dayKey)) {
      dailyMap.set(dayKey, item)
    }
    if (dailyMap.size >= 5) {
      break
    }
  }

  return {
    hourly,
    daily: Array.from(dailyMap.values()),
  }
}

export async function searchCity(
  query: string,
  apiKey: string,
): Promise<Array<{ name: string; country: string; lat: number; lon: number }>> {
  const params = new URLSearchParams({
    q: query,
    limit: '5',
    appid: apiKey,
  })

  const data = await fetchJson<GeoApiResponseItem[]>(
    `https://api.openweathermap.org/geo/1.0/direct?${params.toString()}`,
  )

  return data.map((item) => ({
    name: item.name,
    country: item.country,
    lat: item.lat,
    lon: item.lon,
  }))
}
