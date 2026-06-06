import { useState, useRef, useEffect } from 'react'
import type { Lang } from '../utils/translations'

interface HeaderProps {
  t: Record<string, string>
  lang: Lang
  setLang: (l: Lang) => void
  dark: boolean
  setDark: (d: boolean) => void
  showSaved: boolean
  onToggleSaved: () => void
  onHome: () => void
}

export default function Header({
  t, lang, setLang, dark, setDark,
  showSaved, onToggleSaved, onHome,
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <header className="relative mb-8 bg-blue-100 dark:bg-blue-950/50 py-4">
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative flex items-center justify-center min-h-[36px]">
          <div className="absolute left-0 md:hidden" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="h-10 w-10 rounded-lg cursor-pointer transition-transform hover:scale-110 inline-flex items-center justify-center text-3xl text-blue-600 dark:text-blue-400"
              aria-label="Menu"
            >
              {menuOpen ? '\u2715' : '\u2630'}
            </button>
            {menuOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white/80 backdrop-blur dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg shadow-lg z-50 overflow-hidden min-w-[160px]">
                <div className="px-4 py-3 border-b border-blue-100 dark:border-blue-800/30">
                  {(['es', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setMenuOpen(false) }}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors ${
                        l === lang
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                          : 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-800/40'
                      }`}
                    >
                      {l === 'es' ? 'Español' : 'English'}
                    </button>
                  ))}
                </div>
                <div className="px-4 py-3 border-b border-blue-100 dark:border-blue-800/30">
                  <button
                    onClick={() => { setDark(!dark); setMenuOpen(false) }}
                    className="flex items-center justify-center w-full px-3 py-2 rounded-lg text-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-800/40 cursor-pointer transition-colors"
                    aria-label="Toggle dark mode"
                  >
                    {dark ? '\u2600\uFE0F' : '\u{1F319}'}
                  </button>
                </div>
                <div className="px-4 py-3">
                  <button
                    onClick={() => { onToggleSaved(); setMenuOpen(false) }}
                    className={`flex items-center justify-center w-full px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors ${
                      showSaved
                        ? 'bg-blue-500 text-white'
                        : 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-800/40'
                    }`}
                  >
                    {showSaved ? t.closeSaved : t.savedPlaces}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:block absolute left-0">
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen((prev) => !prev)}
                className="h-9 px-3 rounded-lg bg-blue-500 text-white text-sm cursor-pointer transition-colors hover:bg-blue-600 inline-flex items-center"
              >
                {lang.toUpperCase()}
              </button>
              {langOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white/80 backdrop-blur dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg shadow-lg z-50 overflow-hidden">
                  {(['es', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false) }}
                      className={`block w-full text-left px-4 py-2 text-sm cursor-pointer transition-colors ${
                        l === lang
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                          : 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-800/40'
                      }`}
                    >
                      {l === 'es' ? 'Español' : 'English'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onHome}
            className="text-3xl font-bold text-blue-600 dark:text-blue-400 cursor-pointer transition-all hover:scale-105 hover:drop-shadow-lg active:scale-95 leading-none inline-flex items-center justify-center"
          >
            {t.title}
          </button>

          <div className="hidden md:flex absolute right-0 items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="h-9 w-9 rounded-lg cursor-pointer transition-transform hover:scale-110 inline-flex items-center justify-center text-lg"
              aria-label="Toggle dark mode"
            >
              {dark ? '\u2600\uFE0F' : '\u{1F319}'}
            </button>
            <button
              onClick={onToggleSaved}
              className={`h-9 px-3 rounded-lg text-sm cursor-pointer transition-colors border inline-flex items-center ${
                showSaved
                  ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600'
                  : 'bg-white/80 text-blue-600 border-blue-300 hover:bg-blue-50 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700/50 dark:hover:bg-blue-900/40'
              }`}
            >
              {showSaved ? t.closeSaved : t.savedPlaces}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
