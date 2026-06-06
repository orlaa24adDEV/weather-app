import { useLang } from '../hooks/useLang'

export default function LoadingSpinner() {
  const { t } = useLang()

  return (
    <div className="flex flex-col items-center mt-12">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-4 dark:border-white/20 dark:border-t-white" />
      <p className="text-gray-500 dark:text-gray-400">{t.loading}</p>
    </div>
  )
}
