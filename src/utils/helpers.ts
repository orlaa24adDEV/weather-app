const API_BASE = 'https://openweathermap.org/img/wn'

export function getIconUrl(icon: string, size: '2x' | '4x' = '2x'): string {
  return `${API_BASE}/${icon}@${size}.png`
}

export function formatTemp(temp: number): string {
  return `${Math.round(temp)}°`
}

export function formatDate(timestamp: number, lang: string = 'en'): string {
  return new Date(timestamp * 1000).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function formatTime(timestamp: number, lang: string = 'en'): string {
  return new Date(timestamp * 1000).toLocaleTimeString(lang === 'es' ? 'es-ES' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getDayFromDate(dtTxt: string, lang: string = 'en'): string {
  return new Date(dtTxt).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { weekday: 'long' })
}

export function groupByDay(
  list: { dt_txt: string; main: { temp: number }; weather: { icon: string; description: string }[] }[],
) {
  const grouped: Record<string, typeof list> = {}
  for (const item of list) {
    const day = item.dt_txt.split(' ')[0]
    if (!grouped[day]) grouped[day] = []
    grouped[day].push(item)
  }
  return Object.entries(grouped).slice(1, 6)
}
