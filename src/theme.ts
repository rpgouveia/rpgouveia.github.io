import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/** Mesma chave lida pelo script no <head> do index.html, que aplica o tema antes da primeira pintura. */
const STORAGE_KEY = 'theme'
/** Cor da barra do navegador no celular, igual ao --paper de cada tema. */
const THEME_COLOR: Record<Theme, string> = { light: '#eef1ef', dark: '#0f1d2e' }

const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)')

function storedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

/**
 * Tema da página: segue o sistema até a pessoa escolher pelo botão; a partir daí,
 * a escolha fica salva no navegador.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => storedTheme() ?? (systemDark().matches ? 'dark' : 'light'))

  // Enquanto não houver escolha salva, acompanha o sistema se ele mudar (ex.: modo noturno automático).
  useEffect(() => {
    const media = systemDark()
    const onChange = (e: MediaQueryListEvent) => {
      if (!storedTheme()) setThemeState(e.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  }, [theme])

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Sem persistência: o tema vale só para esta visita.
    }
  }, [])

  return { theme, setTheme }
}
