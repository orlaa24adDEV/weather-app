import type { ForecastResponse } from '../types/weather'
import { getIconUrl, formatTemp, groupByDay, getDayFromDate } from '../utils/helpers'
import { useLang } from '../hooks/useLang'

interface ForecastCardProps {
  data: ForecastResponse
}

export default function ForecastCard({ data }: ForecastCardProps) {
  const { t, lang } = useLang()
  const days = groupByDay(data.list)

  return (
    <div>
      <h3 className="mb-4 text-lg text-blue-600 dark:text-blue-400">{t.forecast}</h3>
      <div className="grid grid-cols-5 max-sm:grid-cols-2 gap-2">
        {days.map(([date, items]) => {
          const midday = items.find((i) => i.dt_txt.includes('12:00')) || items[0]
          const temps = items.map((i) => i.main.temp)
          const high = Math.max(...temps)
          const low = Math.min(...temps)
          return (
            <div
              key={date}
              className="bg-white/30 backdrop-blur rounded-xl p-4 text-center shadow-sm border border-blue-100/50 transition-all duration-200 hover:scale-[1.05] dark:bg-white/5 dark:border-blue-800/30"
            >
              <p className="font-semibold mb-1 text-blue-600 dark:text-blue-400">
                {getDayFromDate(items[0].dt_txt, lang)}
              </p>
              <img
                src={getIconUrl(midday.weather[0].icon)}
                alt={midday.weather[0].description}
                className="mx-auto"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                {midday.weather[0].description}
              </p>
              <p className="flex justify-center gap-2 mt-1">
                <span className="font-semibold text-gray-800 dark:text-white">
                  {formatTemp(high)}
                </span>
                <span className="text-gray-400 dark:text-gray-500">
                  {formatTemp(low)}
                </span>
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
