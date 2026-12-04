import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { L, Lang } from './content/types'
import { ui } from './content/site'

const STORAGE_KEY = 'lang'

/**
 * Ordem: ?lang=en na URL (útil para mandar o link já em inglês), depois a última escolha
 * da pessoa, depois o idioma do navegador.
 */
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'pt' || fromUrl === 'en') return fromUrl
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    // localStorage indisponível (modo privado, por exemplo): segue para o idioma do navegador.
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

type I18n = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Escolhe o texto do idioma atual. */
  t: (text: L) => string
}

const I18nContext = createContext<I18n | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sem persistência: o idioma vale só para esta visita.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = ui.pageTitle[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.pageDescription[lang])
  }, [lang])

  const value = useMemo<I18n>(() => ({ lang, setLang, t: (text) => text[lang] }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>')
  return ctx
}
