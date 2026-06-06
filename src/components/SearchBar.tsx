import { useState, type FormEvent, useRef, useEffect } from 'react'
import { searchCities } from '../services/weatherApi'
import type { GeocodingResult } from '../types/weather'
import { useLang } from '../hooks/useLang'

interface SearchBarProps {
  onSearch: (city: string) => void
  loading: boolean
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const { t } = useLang()
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([])
  const [open, setOpen] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!input.trim()) {
      setSuggestions([])
      setOpen(false)
      return
    }
    debounceRef.current = setTimeout(async () => {
      const results = await searchCities(input)
      setSuggestions(results)
      setOpen(results.length > 0)
    }, 300)
    return () => clearTimeout(debounceRef.current)
  }, [input])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const select = (city: string) => {
    setInput(city)
    setOpen(false)
    onSearch(city)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      setOpen(false)
      onSearch(input)
    }
  }

  return (
    <div ref={wrapperRef} className="relative">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.searchPlaceholder}
            disabled={loading}
            className="px-4 py-2.5 rounded-lg text-base w-[260px] bg-white border border-blue-200 text-gray-800 placeholder-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 dark:bg-blue-900/20 dark:border-blue-700 dark:text-white dark:placeholder-blue-400 dark:focus:ring-blue-500"
          />
          {open && suggestions.length > 0 && (
            <ul className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg shadow-lg z-50 overflow-hidden">
              {suggestions.map((s, i) => (
                <li
                  key={`${s.lat}-${s.lon}-${i}`}
                  onClick={() => select(s.name)}
                  className="px-4 py-2.5 text-sm text-gray-800 dark:text-gray-200 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-800/40 transition-colors"
                >
                  {s.name}{s.state ? `, ${s.state}` : ''}, {s.country}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-2.5 rounded-lg bg-blue-500 text-white text-base cursor-pointer transition-colors hover:bg-blue-600 disabled:bg-blue-300 dark:disabled:bg-blue-800/50 disabled:cursor-not-allowed"
        >
          {t.search}
        </button>
      </form>
    </div>
  )
}
