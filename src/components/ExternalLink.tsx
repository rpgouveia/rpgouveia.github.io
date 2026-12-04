import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import { ui } from '../content/site'

/**
 * Link que abre em nova aba. Mostra uma seta ↗ e avisa o leitor de tela,
 * para a pessoa não ser levada para outra aba sem saber.
 */
export default function ExternalLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  const { t } = useI18n()
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <svg className="external-icon" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M4 2.5h5.5V8M9.5 2.5 2.5 9.5" />
      </svg>
      <span className="visually-hidden"> ({t(ui.newTab)})</span>
    </a>
  )
}
