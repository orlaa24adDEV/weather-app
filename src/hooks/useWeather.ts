import { useState, useCallback, useEffect } from 'react'
import type { CurrentWeatherResponse, ForecastResponse, TemperatureUnit } from '../types/weather'
import { getCurrentWeather, getForecast, getCityPhoto } from '../services/weatherApi'

const STORAGE_KEY = 'weather_saved_places'

function loadSavedPlaces(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

function savePlaces(places: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(places))
}

export function useWeather() {
  const [city, setCity] = useState('')
  const [currentWeather, setCurrentWeather] = useState<CurrentWeatherResponse | null>(null)
  const [forecast, setForecast] = useState<ForecastResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const unit = 'metric' as const
  const [savedPlaces, setSavedPlaces] = useState<string[]>(loadSavedPlaces)

  const [savedWeatherData, setSavedWeatherData] = useState<CurrentWeatherResponse[]>([])
  const [fetchingSaved, setFetchingSaved] = useState(false)
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null)

  const fetchWeather = useCallback(async (searchCity: string, units: TemperatureUnit, lang?: string) => {
    if (!searchCity.trim()) return
    setLoading(true)
    setError(false)
    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(searchCity, units, lang),
        getForecast(searchCity, units, lang),
      ])
      setCurrentWeather(weatherData)
      setForecast(forecastData)
    } catch {
      setError(true)
      setCurrentWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const search = useCallback((searchCity: string, lang?: string) => {
    setCity(searchCity)
    setBackgroundImage(null)
    fetchWeather(searchCity, unit, lang)
    getCityPhoto(searchCity).then(setBackgroundImage)
  }, [unit, fetchWeather])

  const savePlace = useCallback((place: string, weatherData?: CurrentWeatherResponse) => {
    setSavedPlaces((prev) => {
      if (prev.includes(place)) return prev
      const next = [...prev, place]
      savePlaces(next)
      return next
    })
    if (weatherData) {
      setSavedWeatherData((prev) => {
        if (prev.find((d) => d.name === place)) return prev
        return [...prev, weatherData]
      })
    }
  }, [])

  const removePlace = useCallback((place: string) => {
    setSavedPlaces((prev) => {
      const next = prev.filter((p) => p !== place)
      savePlaces(next)
      return next
    })
    setSavedWeatherData((prev) => prev.filter((d) => d.name !== place))
  }, [])

  const fetchSavedWeather = useCallback(async (lang?: string) => {
    const places = loadSavedPlaces()
    if (places.length === 0) return
    setFetchingSaved(true)
    try {
      const results = await Promise.allSettled(
        places.map((p) => getCurrentWeather(p, unit, lang)),
      )
      const data: CurrentWeatherResponse[] = []
      for (const r of results) {
        if (r.status === 'fulfilled') data.push(r.value)
      }
      setSavedWeatherData(data)
    } finally {
      setFetchingSaved(false)
    }
  }, [unit])

  useEffect(() => {
    if (city) {
      fetchWeather(city, unit)
    }
  }, [unit, city, fetchWeather])

  return {
    currentWeather,
    forecast,
    loading,
    error,
    unit,
    search,
    savedPlaces,
    savePlace,
    removePlace,
    savedWeatherData,
    fetchSavedWeather,
    fetchingSaved,
    backgroundImage,
  }
}
