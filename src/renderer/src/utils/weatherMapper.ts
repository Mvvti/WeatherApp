export function getWeatherCondition(weatherCode: number, icon: string): string {
  if (weatherCode === 0) {
    return icon.includes('n') ? 'night' : 'clear'
  }

  if (weatherCode === 1 || weatherCode === 2 || weatherCode === 3) {
    return 'cloudy'
  }

  if (weatherCode === 45 || weatherCode === 48) {
    return 'fog'
  }

  if (weatherCode === 51 || weatherCode === 53 || weatherCode === 55) {
    return 'drizzle'
  }

  if (
    weatherCode === 61 ||
    weatherCode === 63 ||
    weatherCode === 65 ||
    weatherCode === 80 ||
    weatherCode === 81 ||
    weatherCode === 82
  ) {
    return 'rain'
  }

  if (
    weatherCode === 71 ||
    weatherCode === 73 ||
    weatherCode === 75 ||
    weatherCode === 77 ||
    weatherCode === 85 ||
    weatherCode === 86
  ) {
    return 'snow'
  }

  if (weatherCode === 95 || weatherCode === 96 || weatherCode === 99) {
    return 'thunderstorm'
  }

  return 'clear'
}
