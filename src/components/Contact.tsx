import { useI18n } from '../i18n'
import { profile, ui } from '../content/site'
import ExternalLink from './ExternalLink'

export default function Contact() {
  const { t } = useI18n()
  return (
    <section className="section contact" id="contato" aria-labelledby="contato-titulo">
      <div className="section__head">
        <h2 id="contato-titulo">{t(ui.contactTitle)}</h2>
        <p className="section__lead">{t(ui.contactLead)}</p>
      </div>
      <address className="contact__email">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </address>
      <div className="contact__links">
        <ExternalLink className="button" href={profile.linkedin}>
          LinkedIn
        </ExternalLink>
        <ExternalLink className="button" href={profile.github}>
          GitHub
        </ExternalLink>
        {profile.cvUrl && (
          <a className="button" href={profile.cvUrl} download>
            {t(ui.downloadCv)}
          </a>
        )}
      </div>
    </section>
  )
}
