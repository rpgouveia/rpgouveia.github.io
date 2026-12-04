import { useCallback, useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { projects } from '../content/projects'
import { ui } from '../content/site'
import type { Project } from '../content/types'
import ExternalLink from './ExternalLink'

const triggerId = (projectId: string) => `abrir-projeto-${projectId}`

/** Abre o projeto indicado no endereço (#projeto-<id>), para dar para compartilhar um projeto direto. */
function projectFromHash(): string | null {
  const match = window.location.hash.match(/^#projeto-(.+)$/)
  return match && projects.some((p) => p.id === match[1]) ? match[1] : null
}

export default function Projects() {
  const { t } = useI18n()
  const [openId, setOpenId] = useState<string | null>(projectFromHash)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const onHash = () => setOpenId(projectFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const open = (id: string, trigger: HTMLButtonElement) => {
    lastTrigger.current = trigger
    history.replaceState(null, '', `#projeto-${id}`)
    setOpenId(id)
  }

  const close = useCallback(() => {
    // Quem chegou por um link direto (#projeto-x) não clicou em nenhum botão: o foco
    // vai para o "Ver detalhes" desse projeto, para não cair no topo da página.
    const trigger = lastTrigger.current ?? (openId ? document.getElementById(triggerId(openId)) : null)
    history.replaceState(null, '', '#projetos')
    setOpenId(null)
    lastTrigger.current = null
    trigger?.focus()
  }, [openId])

  const current = projects.find((p) => p.id === openId) ?? null

  return (
    <section className="section" id="projetos" aria-labelledby="projetos-titulo">
      <div className="section__head">
        <h2 id="projetos-titulo">{t(ui.projectsTitle)}</h2>
        <p className="section__lead">{t(ui.projectsLead)}</p>
      </div>

      <ul className="project-grid" role="list">
        {projects.map((p) => (
          <li key={p.id}>
            <ProjectCard project={p} onOpen={(el) => open(p.id, el)} />
          </li>
        ))}
      </ul>

      {current && <ProjectDialog project={current} onClose={close} />}
    </section>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (el: HTMLButtonElement) => void }) {
  const { t } = useI18n()
  return (
    <article className="project-card">
      <div className="project-card__body">
        <h3>{t(project.title)}</h3>
        <p>{t(project.summary)}</p>
        <ul className="tags" role="list" aria-label={t(ui.stack)}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <div className="project-card__block">
        <dl className="project-card__meta">
          <div>
            <dt>{t(ui.team)}</dt>
            <dd>{t(project.team)}</dd>
          </div>
          <div>
            <dt>{t(ui.period)}</dt>
            <dd>{t(project.period)}</dd>
          </div>
        </dl>
        <div className="project-card__action">
          <button
            type="button"
            id={triggerId(project.id)}
            className="text-button"
            onClick={(e) => onOpen(e.currentTarget)}
          >
            {t(ui.openProject)}
            <span className="visually-hidden">: {t(project.title)}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  // Onde o clique começou. Uma seleção de texto que começa dentro do conteúdo e termina
  // no fundo também gera um clique no <dialog>, e isso não deve fechar o modal.
  const pressedOnBackdrop = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOnBackdrop.current = e.target === e.currentTarget
      }}
      onClick={(e) => {
        // Clique fora do conteúdo (no fundo escurecido) fecha, se começou e terminou lá.
        if (pressedOnBackdrop.current && e.target === e.currentTarget) e.currentTarget.close()
        pressedOnBackdrop.current = false
      }}
    >
      <div className="project-dialog__inner">
        <header className="project-dialog__header">
          <h2 id="dialog-title">{t(project.title)}</h2>
          <button type="button" className="icon-button" onClick={() => ref.current?.close()} aria-label={t(ui.close)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </header>

        <ul className="tags" role="list" aria-label={t(ui.stack)}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <h3>{t(ui.problem)}</h3>
        <p>{t(project.problem)}</p>

        <h3>{t(ui.whatIDid)}</h3>
        <p>{t(project.roleIntro)}</p>
        <ul className="bullets">
          {project.role.map((item) => (
            <li key={item.en}>{t(item)}</li>
          ))}
        </ul>
        {project.roleOutro && <p>{t(project.roleOutro)}</p>}

        <h3>{t(ui.highlights)}</h3>
        <ul className="bullets">
          {project.highlights.map((item) => (
            <li key={item.en}>{t(item)}</li>
          ))}
        </ul>

        <h3>{t(ui.context)}</h3>
        <p>
          {t(project.context)}
          {project.teamNote && <> {t(project.teamNote)}</>}
        </p>

        <div className="project-dialog__links">
          {project.links.map((link) => (
            <ExternalLink key={link.href} className="button" href={link.href}>
              {t(link.label)}
            </ExternalLink>
          ))}
          {project.status && <span className="status">{t(project.status)}</span>}
        </div>
      </div>
    </dialog>
  )
}
