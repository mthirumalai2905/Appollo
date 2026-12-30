import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as en from './data'
import * as no from './data.no'

const LanguageContext = createContext(null)
const KEY = 'appollo-language'

// Order: ?lang= in the link, the visitor's own choice, then location.
// The time zone tells us the visitor is in Norway without sending their IP address anywhere.
function detect() {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked === 'no' || asked === 'en') return asked
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'no' || saved === 'en') return saved
  } catch {
    // Storage can be blocked. Detection still works.
  }
  const languages = navigator.languages || [navigator.language || '']
  if (languages.some((tag) => /^(nb|nn|no)\b/i.test(tag))) return 'no'
  return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Oslo' ? 'no' : 'en'
}

const bySlug = (list, text) => list.map((item) => ({ ...item, ...text[item.slug] }))

const content = {
  en,
  no: {
    ...en,
    modules: bySlug(en.modules, no.modules),
    homeModules: bySlug(en.homeModules, no.modules),
    customers: bySlug(en.customers, no.customers),
    faqs: no.faqs,
    plans: no.plans,
    included: no.included,
    values: no.values,
  },
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detect)

  useEffect(() => {
    document.documentElement.lang = lang === 'no' ? 'nb' : 'en'
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      t: (english, norwegian) => (lang === 'no' ? norwegian : english),
      data: content[lang],
      choose(next) {
        setLang(next)
        try {
          localStorage.setItem(KEY, next)
        } catch {
          // The choice still applies to this visit.
        }
      },
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
