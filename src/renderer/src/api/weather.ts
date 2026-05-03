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

type SearchResult = {
  name: string
  country: string
  lat: number
  lon: number
}

type GeocodingApiResponse = {
  results?: Array<{
    name: string
    country: string
    latitude: number
    longitude: number
  }>
}

type ForecastApiResponse = {
  current: {
    temperature_2m: number
    relative_humidity_2m: number
    apparent_temperature: number
    weather_code: number
    wind_speed_10m: number
    pressure_msl: number
    is_day: number
  }
  hourly: {
    time: string[]
    temperature_2m: number[]
    weather_code: number[]
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

function toUnixTimestamp(value: string): number {
  return Math.floor(new Date(value).getTime() / 1000)
}

export function wmoToIcon(code: number, isDay: number): string {
  switch (code) {
    case 0:
      return isDay ? '01d' : '01n'
    case 1:
      return isDay ? '02d' : '02n'
    case 2:
      return '03d'
    case 3:
      return '04d'
    case 45:
    case 48:
      return '50d'
    case 51:
    case 53:
    case 55:
      return '09d'
    case 61:
    case 63:
    case 65:
      return isDay ? '10d' : '10n'
    case 71:
    case 73:
    case 75:
    case 77:
      return '13d'
    case 80:
    case 81:
    case 82:
      return '09d'
    case 85:
    case 86:
      return '13d'
    case 95:
    case 96:
    case 99:
      return '11d'
    default:
      return '03d'
  }
}

export function wmoToDescription(code: number): string {
  switch (code) {
    case 0:
      return 'bezchmurnie'
    case 1:
      return 'przeważnie bezchmurnie'
    case 2:
      return 'częściowe zachmurzenie'
    case 3:
      return 'zachmurzenie duże'
    case 45:
    case 48:
      return 'mgła'
    case 51:
    case 53:
    case 55:
      return 'mżawka'
    case 61:
    case 63:
    case 65:
      return 'deszcz'
    case 71:
    case 73:
    case 75:
      return 'opady śniegu'
    case 77:
      return 'ziarna śniegu'
    case 80:
    case 81:
    case 82:
      return 'przelotny deszcz'
    case 85:
    case 86:
      return 'przelotne opady śniegu'
    case 95:
      return 'burza'
    case 96:
    case 99:
      return 'burza z gradem'
    default:
      return 'zachmurzenie'
  }
}

export async function searchCity(query: string): Promise<SearchResult[]> {
  const params = new URLSearchParams({
    name: query,
    count: '5',
    language: 'pl',
    format: 'json',
  })

  const data = await fetchJson<GeocodingApiResponse>(
    `https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`,
  )

  return (data.results ?? []).map((item) => ({
    name: item.name,
    country: item.country,
    lat: item.latitude,
    lon: item.longitude,
  }))
}

export async function fetchWeather(
  city: string,
  units: Units,
): Promise<{ current: WeatherData; forecast: ForecastData }> {
  const results = await searchCity(city)
  const location = results[0]

  if (!location) {
    throw new Error('Nie znaleziono miasta')
  }

  const params = new URLSearchParams({
    latitude: location.lat.toString(),
    longitude: location.lon.toString(),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,is_day',
    hourly: 'temperature_2m,weather_code',
    daily: 'weather_code,temperature_2m_max',
    timezone: 'auto',
    forecast_days: '6',
    temperature_unit: units === 'metric' ? 'celsius' : 'fahrenheit',
    wind_speed_unit: 'ms',
  })

  const data = await fetchJson<ForecastApiResponse>(
    `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
  )

  const current: WeatherData = {
    city: location.name,
    country: location.country,
    temp: data.current.temperature_2m,
    feelsLike: data.current.apparent_temperature,
    description: wmoToDescription(data.current.weather_code),
    weatherCode: data.current.weather_code,
    weatherIcon: wmoToIcon(data.current.weather_code, data.current.is_day),
    humidity: data.current.relative_humidity_2m,
    windSpeed: Math.round(data.current.wind_speed_10m * 10) / 10,
    pressure: Math.round(data.current.pressure_msl),
    dt: Math.floor(Date.now() / 1000),
  }

  const hourly: ForecastItem[] = data.hourly.time.slice(0, 8).map((time, index) => ({
    dt: toUnixTimestamp(time),
    temp: data.hourly.temperature_2m[index] ?? 0,
    weatherCode: data.hourly.weather_code[index] ?? 0,
    weatherIcon: wmoToIcon(data.hourly.weather_code[index] ?? 0, 1),
    description: wmoToDescription(data.hourly.weather_code[index] ?? 0),
  }))

  const daily: ForecastItem[] = data.daily.time.slice(0, 5).map((time, index) => ({
    dt: toUnixTimestamp(time),
    temp: data.daily.temperature_2m_max[index] ?? 0,
    weatherCode: data.daily.weather_code[index] ?? 0,
    weatherIcon: wmoToIcon(data.daily.weather_code[index] ?? 0, 1),
    description: wmoToDescription(data.daily.weather_code[index] ?? 0),
  }))

  return {
    current,
    forecast: {
      hourly,
      daily,
    },
  }
}
