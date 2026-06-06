import type { CurrentWeatherResponse } from '../types/weather'
import { getIconUrl, formatTemp } from '../utils/helpers'

interface SavedPlaceCardProps {
  data: CurrentWeatherResponse
  onClick: () => void
  onRemove: () => void
}

export default function SavedPlaceCard({ data, onClick, onRemove }: SavedPlaceCardProps) {
  const { name, sys, weather, main } = data
  const condition = weather[0]

  return (
    <div className="relative">
      <button
        onClick={onRemove}
        className="absolute -top-2 -right-2 z-10 w-7 h-7 rounded-full bg-red-500 text-white text-sm cursor-pointer transition-colors hover:bg-red-600 shadow"
      >
        &times;
      </button>
      <button
        onClick={onClick}
        className="flex flex-col items-center gap-1 p-5 rounded-2xl bg-white/30 backdrop-blur shadow-sm border border-blue-100/50 transition-all duration-200 hover:shadow-md hover:scale-[1.05] cursor-pointer w-full dark:bg-white/5 dark:border-blue-800/30 dark:hover:bg-blue-900/20"
      >
        <img src={getIconUrl(condition.icon, '4x')} alt={condition.description} />
        <span className="text-3xl font-light text-gray-800 dark:text-white">
          {formatTemp(main.temp)}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">
          {condition.description}
        </span>
        <span className="font-semibold text-blue-600 dark:text-blue-400">
          {name}, {sys.country}
        </span>
      </button>
    </div>
  )
}
