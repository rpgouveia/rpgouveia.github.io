import { useI18n } from '../i18n'
import { profile, ui } from '../content/site'
import ExternalLink from './ExternalLink'

/** Fica fora do <main> para ser reconhecido como rodapé da página (landmark contentinfo). */
export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}.{' '}
        <ExternalLink href="https://github.com/rpgouveia/rpgouveia.github.io">{t(ui.footer)}</ExternalLink>
      </p>
    </footer>
  )
}
