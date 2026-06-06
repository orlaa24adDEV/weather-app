import type { CurrentWeatherResponse } from '../types/weather'
import { getIconUrl, formatTemp } from '../utils/helpers'
import { useLang } from '../hooks/useLang'

interface WeatherCardProps {
  data: CurrentWeatherResponse
  unit: string
  isSaved: boolean
  onSave: () => void
}

export default function WeatherCard({ data, unit, isSaved, onSave }: WeatherCardProps) {
  const { t } = useLang()
  const { weather, main, name, sys } = data
  const condition = weather[0]

  return (
    <button
      onClick={onSave}
      className={`w-full bg-white/30 backdrop-blur rounded-2xl p-8 text-center mb-4 shadow-sm border-2 transition-all duration-200 cursor-pointer hover:shadow-md hover:scale-[1.02] dark:bg-white/5 ${
        isSaved
          ? 'border-blue-400 dark:border-blue-500'
          : 'border-blue-100/50 dark:border-blue-800/30 hover:border-blue-300 dark:hover:border-blue-600/50'
      }`}
    >
      <h2 className="text-2xl mb-2 text-blue-600 dark:text-blue-400">
        {name}, {sys.country}
      </h2>
      <div className="flex items-center justify-center gap-2">
        <img src={getIconUrl(condition.icon, '4x')} alt={condition.description} />
        <span className="text-6xl font-light text-gray-800 dark:text-white">
          {formatTemp(main.temp)}
        </span>
        <span className="text-2xl align-super text-blue-500 dark:text-blue-300">
          &deg;{unit === 'metric' ? 'C' : 'F'}
        </span>
      </div>
      <p className="capitalize text-lg mb-1 text-gray-700 dark:text-gray-300">
        {condition.description}
      </p>
      <p className="text-gray-500 dark:text-gray-400">
        {t.feelsLike} {formatTemp(main.feels_like)}&deg;{unit === 'metric' ? 'C' : 'F'}
      </p>
      <p className="text-gray-500 dark:text-gray-400">
        {t.high}: {formatTemp(main.temp_max)} / {t.low}: {formatTemp(main.temp_min)}
      </p>
      <p className={`mt-3 text-sm font-semibold ${isSaved ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
        {isSaved ? t.saved : t.savePlace}
      </p>
    </button>
  )
}
