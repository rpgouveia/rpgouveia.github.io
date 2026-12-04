import { Fragment } from 'react'
import { useI18n } from '../i18n'
import { profile, ui } from '../content/site'
import type { Lang } from '../content/types'
import { useTheme } from '../theme'

/** Cada idioma é nomeado na própria língua, como é praxe em seletores de idioma. */
const languages: { code: Lang; label: string; name: string; htmlLang: string }[] = [
  { code: 'pt', label: 'PT', name: 'Português', htmlLang: 'pt-BR' },
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en' },
]

const sections = [
  { id: 'projetos', label: ui.nav.projects },
  { id: 'sobre', label: ui.nav.about },
  { id: 'experiencia', label: ui.nav.experience },
  { id: 'publicacoes', label: ui.nav.publications },
  { id: 'contato', label: ui.nav.contact },
]

export default function Header() {
  const { lang, setLang, t } = useI18n()
  const { theme, setTheme } = useTheme()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__name" href="#topo">
          {profile.name}
        </a>
        <nav aria-label={t(ui.nav.label)}>
          <ul className="site-nav">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{t(s.label)}</a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Dois botões em vez de um: o nome acessível bate com o texto visível (PT, EN),
            e aria-pressed diz qual idioma está ativo. */}
        <div className="lang-toggle" role="group" aria-label={t(ui.langGroup)}>
          {languages.map((l, i) => (
            <Fragment key={l.code}>
              {i > 0 && <span aria-hidden="true">/</span>}
              <button
                type="button"
                lang={l.htmlLang}
                aria-pressed={lang === l.code}
                onClick={() => setLang(l.code)}
                title={l.name}
              >
                {l.label}
                <span className="visually-hidden"> – {l.name}</span>
              </button>
            </Fragment>
          ))}
        </div>
        {/* Nome fixo ("Modo escuro") e aria-pressed: o leitor de tela diz se está ligado ou não. */}
        <button
          type="button"
          className="theme-toggle"
          aria-pressed={theme === 'dark'}
          aria-label={t(ui.darkMode)}
          title={t(ui.darkMode)}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? (
            // Sol: no escuro, mostra para onde o botão leva.
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <circle cx="10" cy="10" r="3.5" />
              <path d="M10 1.5v2.5M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.8 1.8M14.2 14.2 16 16M4 16l1.8-1.8M14.2 5.8 16 4" />
            </svg>
          ) : (
            // Lua.
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M16.5 12.3A7 7 0 0 1 7.7 3.5a7 7 0 1 0 8.8 8.8Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
