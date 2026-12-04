export type Lang = 'pt' | 'en'

/** Texto nos dois idiomas. */
export type L = Record<Lang, string>

export type Link = { label: L; href: string }

export type Project = {
  id: string
  title: L
  /** Frase curta do card. */
  summary: L
  tags: string[]
  problem: L
  /** Parágrafo de abertura da seção "O que eu fiz". */
  roleIntro: L
  role: L[]
  /** Parágrafo opcional depois da lista "O que eu fiz". */
  roleOutro?: L
  highlights: L[]
  /** Contexto do projeto: disciplina, bolsa, tamanho da equipe. */
  context: L
  /** Período curto mostrado no carimbo do card. */
  period: L
  /** "Individual", "Dupla", "Grupo de 5"... */
  team: L
  /** Parte dos colegas, quando houver. */
  teamNote?: L
  links: Link[]
  /** Nota quando não há demo ou repositório, por exemplo "artigo em análise". */
  status?: L
}

export type TimelineItem = {
  period: L
  title: L
  org: string
  detail?: L
}

export type Publication = {
  authors?: string
  title: L
  venue: L
  href?: string
  status?: L
}
