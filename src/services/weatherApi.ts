import axios from 'axios'
import type { CurrentWeatherResponse, ForecastResponse, GeocodingResult, TemperatureUnit } from '../types/weather'

const API_KEY = import.meta.env.VITE_OWM_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'
const GEO_URL = 'https://api.openweathermap.org/geo/1.0'

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
  },
})

const geoApi = axios.create({
  baseURL: GEO_URL,
  params: {
    appid: API_KEY,
  },
})

export async function getCurrentWeather(
  city: string,
  units: TemperatureUnit = 'metric',
  lang?: string,
): Promise<CurrentWeatherResponse> {
  const { data } = await api.get<CurrentWeatherResponse>('/weather', {
    params: { q: city, units, lang },
  })
  return data
}

export async function getForecast(
  city: string,
  units: TemperatureUnit = 'metric',
  lang?: string,
): Promise<ForecastResponse> {
  const { data } = await api.get<ForecastResponse>('/forecast', {
    params: { q: city, units, lang },
  })
  return data
}

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return []
  const { data } = await geoApi.get<GeocodingResult[]>('/direct', {
    params: { q: query, limit: 5 },
  })
  return data
}

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY

export async function getCityPhoto(city: string): Promise<string | null> {
  if (!UNSPLASH_KEY) return null
  try {
    const { data } = await axios.get<{
      results: { urls: { regular: string } }[]
    }>('https://api.unsplash.com/search/photos', {
      params: { query: city, orientation: 'landscape', per_page: 1 },
      headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
    })
    return data.results[0]?.urls.regular ?? null
  } catch {
    return null
  }
}
