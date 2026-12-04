import { useI18n } from '../i18n'
import { publications, ui } from '../content/site'
import ExternalLink from './ExternalLink'

export default function Publications() {
  const { t } = useI18n()
  return (
    <section className="section" id="publicacoes" aria-labelledby="publicacoes-titulo">
      <div className="section__head">
        <h2 id="publicacoes-titulo">{t(ui.publicationsTitle)}</h2>
      </div>
      <ul className="publications" role="list">
        {publications.map((pub) => (
          <li key={pub.title.en}>
            {pub.authors && <p className="publications__authors">{pub.authors}</p>}
            <p className="publications__title">
              {pub.href ? (
                <ExternalLink href={pub.href}>{t(pub.title)}</ExternalLink>
              ) : (
                t(pub.title)
              )}
            </p>
            <p className="publications__venue">
              {t(pub.venue)}
              {pub.status && <span className="status">{t(pub.status)}</span>}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
