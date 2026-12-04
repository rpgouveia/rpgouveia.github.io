import { useI18n } from '../i18n'
import { hero, profile, titleBlock, ui } from '../content/site'
import ExternalLink from './ExternalLink'

const COLUMNS = ['1', '2', '3', '4', '5', '6']
const ROWS = ['A', 'B', 'C', 'D']

/**
 * O topo é uma folha de desenho técnico: margem com zonas de referência
 * (1–6 na horizontal, A–D na vertical) e o carimbo no canto inferior direito.
 */
export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="hero" id="topo" aria-labelledby="hero-name">
      <div className="sheet">
        <div className="sheet__zones sheet__zones--top" aria-hidden="true">
          {COLUMNS.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className="sheet__zones sheet__zones--left" aria-hidden="true">
          {ROWS.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>
        <div className="sheet__zones sheet__zones--right" aria-hidden="true">
          {ROWS.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>
        <div className="sheet__zones sheet__zones--bottom" aria-hidden="true">
          {COLUMNS.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>

        <div className="sheet__drawing">
          <div className="sheet__border" aria-hidden="true">
            <span className="sheet__line sheet__line--top" />
            <span className="sheet__line sheet__line--right" />
            <span className="sheet__line sheet__line--bottom" />
            <span className="sheet__line sheet__line--left" />
          </div>

          <div className="hero__content">
            {/* <hgroup>: cargo e slogan são parte do cabeçalho do <h1>, não títulos próprios. */}
            <hgroup className="hero__heading">
              <p className="hero__role">{t(hero.role)}</p>
              <h1 id="hero-name" className="hero__name">
                {profile.name}
              </h1>
              <p className="hero__headline">{t(hero.headline)}</p>
            </hgroup>
            <p className="hero__intro">{t(hero.intro)}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projetos">
                {t(ui.seeProjects)}
              </a>
              {profile.cvUrl && (
                <a className="button" href={profile.cvUrl} download>
                  {t(ui.downloadCv)}
                </a>
              )}
              <ExternalLink className="button" href={profile.linkedin}>
                LinkedIn
              </ExternalLink>
              <ExternalLink className="button" href={profile.github}>
                GitHub
              </ExternalLink>
            </div>
          </div>

          <dl className="title-block">
            {titleBlock.map((row) => (
              <div className="title-block__row" key={row.label.en}>
                <dt>{t(row.label)}</dt>
                <dd>{t(row.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
