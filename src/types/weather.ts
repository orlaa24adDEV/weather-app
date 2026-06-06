export interface Coordinates {
  lat: number
  lon: number
}

export interface WeatherCondition {
  id: number
  main: string
  description: string
  icon: string
}

export interface MainWeatherData {
  temp: number
  feels_like: number
  temp_min: number
  temp_max: number
  pressure: number
  humidity: number
}

export interface WindData {
  speed: number
  deg: number
}

export interface CurrentWeatherResponse {
  coord: Coordinates
  weather: WeatherCondition[]
  main: MainWeatherData
  visibility: number
  wind: WindData
  clouds: { all: number }
  dt: number
  sys: { country: string; sunrise: number; sunset: number }
  timezone: number
  id: number
  name: string
}

export interface ForecastItem {
  dt: number
  main: MainWeatherData & { sea_level?: number; grnd_level?: number }
  weather: WeatherCondition[]
  clouds: { all: number }
  wind: WindData
  visibility: number
  pop: number
  dt_txt: string
}

export interface ForecastResponse {
  list: ForecastItem[]
  city: {
    id: number
    name: string
    coord: Coordinates
    country: string
    timezone: number
    sunrise: number
    sunset: number
  }
}

export interface GeocodingResult {
  name: string
  local_names?: Record<string, string>
  lat: number
  lon: number
  country: string
  state?: string
}

export type TemperatureUnit = 'metric' | 'imperial'
