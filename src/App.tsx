import { useState, useEffect } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import SpainMap from './components/SpainMap'
import WeatherCard from './components/WeatherCard'
import ForecastCard from './components/ForecastCard'
import WeatherDetails from './components/WeatherDetails'
import LoadingSpinner from './components/LoadingSpinner'
import SavedPlaceCard from './components/SavedPlaceCard'
import { useLang } from './hooks/useLang'
import { useWeather } from './hooks/useWeather'
import './App.css'

export default function App() {
  const {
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
  } = useWeather()
  const { t, setLang, lang } = useLang()
  const [dark, setDark] = useState(false)
  const [showSaved, setShowSaved] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const currentCity = currentWeather?.name

  const goHome = () => {
    setShowSaved(false)
  }

  const handleSearch = (city: string) => {
    search(city, lang)
  }

  const handleShowSaved = () => {
    setShowSaved((prev) => {
      if (!prev) {
        fetchSavedWeather(lang)
      }
      return !prev
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      {backgroundImage && (
        <div
          className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        </div>
      )}
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        dark={dark}
        setDark={setDark}
        showSaved={showSaved}
        onToggleSaved={handleShowSaved}
        onHome={goHome}
      />

      <div className="max-w-5xl mx-auto px-4 py-8 relative z-10 w-full flex-1 flex flex-col">

      <main className="flex-1 flex flex-col">
        {error && (
          <p className="bg-red-100 text-red-700 dark:bg-red-900/60 dark:text-red-300 p-3 rounded-lg text-center mb-4">
            {t.cityNotFound}
          </p>
        )}

        {showSaved ? (
          <>
            <div className="mb-6 flex justify-center">
              <SearchBar onSearch={handleSearch} loading={loading} />
            </div>
            <h2 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-4 text-center">
              {t.yourSavedPlaces}
            </h2>
            {fetchingSaved && <LoadingSpinner />}
            {!fetchingSaved && savedWeatherData.length === 0 && (
              <p className="text-center text-gray-500 dark:text-gray-400">
                {t.noSavedPlaces}
              </p>
            )}
            {!fetchingSaved && savedWeatherData.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {savedWeatherData.map((data) => (
                  <SavedPlaceCard
                    key={data.id}
                    data={data}
                    onClick={() => {
                      handleSearch(data.name)
                      setShowSaved(false)
                    }}
                    onRemove={() => {
                      removePlace(data.name)
                    }}
                  />
                ))}
              </div>
            )}
          </>
        ) : currentWeather && !loading ? (
          <>
            <div className="mb-6 flex justify-center">
              <SearchBar onSearch={handleSearch} loading={loading} />
            </div>
            <WeatherCard
              data={currentWeather}
              unit={unit}
              isSaved={!!(currentCity && savedPlaces.includes(currentCity))}
              onSave={() => {
                if (!currentCity) return
                if (savedPlaces.includes(currentCity)) {
                  removePlace(currentCity)
                } else {
                  savePlace(currentCity, currentWeather ?? undefined)
                }
              }}
            />
            <WeatherDetails data={currentWeather} />
            {forecast && <ForecastCard data={forecast} />}
          </>
        ) : loading ? (
          <LoadingSpinner />
        ) : (
          <div className="flex-1 flex items-start justify-center pt-16">
            <div className="text-center">
              <div className="flex justify-center">
                <SearchBar onSearch={handleSearch} loading={loading} />
              </div>
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-4">
                  Temperaturas en España
                </h2>
                <SpainMap />
              </div>
            </div>
          </div>
        )}
      </main>
      <footer className="mt-12 text-center text-sm text-gray-400 dark:text-gray-600">
        <p>
          &copy; 2026{' '}
          <span className="text-blue-500 dark:text-blue-400">Orlando Arambulo Diaz</span>
          {' '}&mdash;{' '}
          <a
            href="https://www.linkedin.com/in/orlaa24ad/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 dark:text-blue-400 hover:underline"
          >
            LinkedIn
          </a>
          {' '}&middot;{' '}
          <a
            href="https://github.com/orlaa24adDEV/weather-app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 dark:text-blue-400 hover:underline"
          >
            GitHub
          </a>
        </p>
      </footer>
      </div>
    </div>
  )
}
