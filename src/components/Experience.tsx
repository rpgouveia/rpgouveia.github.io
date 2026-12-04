import { useI18n } from '../i18n'
import { education, experience, ui } from '../content/site'
import type { TimelineItem } from '../content/types'

export default function Experience() {
  const { t } = useI18n()
  return (
    <section className="section" id="experiencia" aria-labelledby="experiencia-titulo">
      <div className="section__head">
        <h2 id="experiencia-titulo">{t(ui.experienceTitle)}</h2>
      </div>
      <div className="timelines">
        <Timeline items={experience} />
        <div>
          <h3 className="timelines__subtitle">{t(ui.educationTitle)}</h3>
          <Timeline items={education} />
        </div>
      </div>
    </section>
  )
}

function Timeline({ items }: { items: TimelineItem[] }) {
  const { t } = useI18n()
  return (
    // role="list": o Safari tira a semântica de lista quando o CSS remove os marcadores.
    <ol className="timeline" role="list">
      {items.map((item) => (
        <li key={`${item.org}-${item.period.en}`}>
          <p className="timeline__period">{t(item.period)}</p>
          <p className="timeline__title">
            {t(item.title)}
            <span className="timeline__org">{item.org}</span>
          </p>
          {item.detail && <p className="timeline__detail">{t(item.detail)}</p>}
        </li>
      ))}
    </ol>
  )
}
