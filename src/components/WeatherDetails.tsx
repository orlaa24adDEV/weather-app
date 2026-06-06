import type { CurrentWeatherResponse } from '../types/weather'
import { formatTime } from '../utils/helpers'
import { useLang } from '../hooks/useLang'

interface WeatherDetailsProps {
  data: CurrentWeatherResponse
}

export default function WeatherDetails({ data }: WeatherDetailsProps) {
  const { t, lang } = useLang()
  const { main, wind, visibility, sys } = data

  return (
    <div className="grid grid-cols-3 max-sm:grid-cols-2 gap-2 mb-4">
      <div className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30">
        <span className="block text-xs text-blue-600 dark:text-blue-400 mb-1">{t.humidity}</span>
        <span className="text-lg font-semibold text-gray-800 dark:text-white">{main.humidity}%</span>
      </div>
      <div className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30">
        <span className="block text-xs text-blue-600 dark:text-blue-400 mb-1">{t.wind}</span>
        <span className="text-lg font-semibold text-gray-800 dark:text-white">{wind.speed} {t.ms}</span>
      </div>
      <div className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30">
        <span className="block text-xs text-blue-600 dark:text-blue-400 mb-1">{t.pressure}</span>
        <span className="text-lg font-semibold text-gray-800 dark:text-white">{main.pressure} {t.hPa}</span>
      </div>
      <div className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30">
        <span className="block text-xs text-blue-600 dark:text-blue-400 mb-1">{t.visibility}</span>
        <span className="text-lg font-semibold text-gray-800 dark:text-white">{(visibility / 1000).toFixed(1)} {t.km}</span>
      </div>
      <div className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30">
        <span className="block text-xs text-blue-600 dark:text-blue-400 mb-1">{t.sunrise}</span>
        <span className="text-lg font-semibold text-gray-800 dark:text-white">{formatTime(sys.sunrise, lang)}</span>
      </div>
      <div className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30">
        <span className="block text-xs text-blue-600 dark:text-blue-400 mb-1">{t.sunset}</span>
        <span className="text-lg font-semibold text-gray-800 dark:text-white">{formatTime(sys.sunset, lang)}</span>
      </div>
    </div>
  )
}
