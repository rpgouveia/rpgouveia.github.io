import { useI18n } from '../i18n'
import { about, languages, skills, ui } from '../content/site'

export default function About() {
  const { t } = useI18n()
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-titulo">
      <div className="section__head">
        <h2 id="sobre-titulo">{t(ui.aboutTitle)}</h2>
      </div>
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((p) => (
            <p key={p.en}>{t(p)}</p>
          ))}
        </div>
        <aside className="about__aside">
          <h3>{t(ui.skillsTitle)}</h3>
          <dl className="skill-list">
            {skills.map((g) => (
              <div key={g.group.en}>
                <dt>{t(g.group)}</dt>
                <dd>
                  <ul className="tags" role="list">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <h3>{t(ui.languagesTitle)}</h3>
          <ul className="plain-list" role="list">
            {languages.map((l) => (
              <li key={l.name.en}>
                {t(l.name)}, {t(l.level)}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
