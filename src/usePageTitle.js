import { useEffect } from 'react'
import { useLanguage } from './i18n'

export default function usePageTitle(title) {
  const { t } = useLanguage()
  const fallback = t(
    'Appollo – Property operations, put into a system',
    'Appollo – Eiendomsdrift, satt i system',
  )

  useEffect(() => {
    document.title = title ? `${title} – Appollo` : fallback
  }, [title, fallback])
}
