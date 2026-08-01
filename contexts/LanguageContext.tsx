'use client'

import { createContext, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import enData from '@/lib/translations/en.json'

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'vi', label: 'VI', name: 'Tiếng Việt' },
  { code: 'ja', label: 'JA', name: '日本語' },
  { code: 'zh-CN', label: '简', name: '简体中文' },
  { code: 'zh-TW', label: '繁', name: '繁體中文' },
  { code: 'ko', label: 'KO', name: '한국어' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'ar', label: 'AR', name: 'العربية' },
  { code: 'hi', label: 'HI', name: 'हिन्दी' },
  { code: 'it', label: 'IT', name: 'Italiano' },
  { code: 'th', label: 'TH', name: 'ไทย' },
] as const

export type LangCode = (typeof LANGUAGES)[number]['code']

type TranslationValue = string | { [key: string]: TranslationValue }
type Translations = Record<string, Record<string, TranslationValue>>

interface LanguageContextValue {
  lang: LangCode
  setLang: (lang: LangCode) => void
  t: (key: string) => string
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
})

function subscribeToStorage(cb: () => void) {
  window.addEventListener('storage', cb)
  return () => window.removeEventListener('storage', cb)
}

function readLang(): LangCode {
  const v = localStorage.getItem('lang') as LangCode | null
  if (v && LANGUAGES.some((l) => l.code === v)) return v
  return 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(subscribeToStorage, readLang, () => 'en' as LangCode)
  const [local, setLocal] = useState<LangCode | null>(null)
  const lang = local ?? stored

  const [translations, setTranslations] = useState<Translations>({ en: enData as Record<string, TranslationValue> })

  useEffect(() => {
    async function loadTranslations() {
      try {
        const en = await import('@/lib/translations/en.json')
        const vi = await import('@/lib/translations/vi.json')
        const ja = await import('@/lib/translations/ja.json')
        const zhCN = await import('@/lib/translations/zh-CN.json')
        const zhTW = await import('@/lib/translations/zh-TW.json')
        const ko = await import('@/lib/translations/ko.json')
        const fr = await import('@/lib/translations/fr.json')
        const de = await import('@/lib/translations/de.json')
        const es = await import('@/lib/translations/es.json')
        const pt = await import('@/lib/translations/pt.json')
        const ru = await import('@/lib/translations/ru.json')
        const ar = await import('@/lib/translations/ar.json')
        const hi = await import('@/lib/translations/hi.json')
        const it = await import('@/lib/translations/it.json')
        const th = await import('@/lib/translations/th.json')
        setTranslations({
          en: en.default ?? en,
          vi: vi.default ?? vi,
          ja: ja.default ?? ja,
          'zh-CN': zhCN.default ?? zhCN,
          'zh-TW': zhTW.default ?? zhTW,
          ko: ko.default ?? ko,
          fr: fr.default ?? fr,
          de: de.default ?? de,
          es: es.default ?? es,
          pt: pt.default ?? pt,
          ru: ru.default ?? ru,
          ar: ar.default ?? ar,
          hi: hi.default ?? hi,
          it: it.default ?? it,
          th: th.default ?? th,
        })
      } catch {
        // fallback: some translations not loaded
      }
    }
    loadTranslations()
  }, [])

  const setLang = useCallback((l: LangCode) => {
    localStorage.setItem('lang', l)
    setLocal(l)
    window.dispatchEvent(new Event('storage'))
    document.documentElement.lang = l
  }, [])

  const resolveKey = useCallback((data: TranslationValue, key: string): string | undefined => {
    const parts = key.split('.')
    let current: TranslationValue = data
    for (const part of parts) {
      if (typeof current !== 'object' || current === null) return undefined
      current = current[part]
    }
    return typeof current === 'string' ? current : undefined
  }, [])

  const t = useCallback(
    (key: string): string => {
      return resolveKey(translations[lang], key) ?? resolveKey(translations['en'], key) ?? key
    },
    [lang, translations, resolveKey],
  )

  const value = useMemo(
    () => ({ lang, setLang, t }),
    [lang, setLang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
