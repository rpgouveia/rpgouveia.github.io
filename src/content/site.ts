import type { L, Publication, TimelineItem } from './types'

export const profile = {
  name: 'Renato Gouveia',
  email: 'rpgouveia@gmail.com',
  linkedin: 'https://www.linkedin.com/in/renato-gouveia',
  github: 'https://github.com/rpgouveia',
  /**
   * Caminho do currículo em PDF. Coloque o arquivo em public/ (ex.: public/renato-gouveia-cv.pdf)
   * e escreva '/renato-gouveia-cv.pdf' aqui. Com null, o botão não aparece.
   */
  cvUrl: null as string | null,
}

export const hero = {
  role: {
    pt: 'Desenvolvedor full stack com formação em Engenharia Mecânica',
    en: 'Full-stack developer with a mechanical engineering background',
  } satisfies L,
  headline: {
    pt: 'Antes de escrever código, eu desenho o problema.',
    en: 'Before I write code, I draw the problem.',
  } satisfies L,
  intro: {
    pt: 'Passei anos projetando máquinas antes de migrar para software. Hoje construo aplicações web, pipelines de dados e ferramentas de visão computacional com o mesmo método: entender o requisito, modelar, testar e documentar.',
    en: 'I spent years designing machines before moving into software. Today I build web apps, data pipelines and computer vision tools with the same method: understand the requirement, model it, test it and document it.',
  } satisfies L,
}

/** Campos do carimbo (legenda) da folha no topo da página. */
export const titleBlock: { label: L; value: L }[] = [
  { label: { pt: 'Autor', en: 'Drawn by' }, value: { pt: 'Renato Gouveia', en: 'Renato Gouveia' } },
  {
    label: { pt: 'Função', en: 'Role' },
    value: { pt: 'Desenvolvedor full stack', en: 'Full-stack developer' },
  },
  {
    label: { pt: 'Formação', en: 'Education' },
    value: { pt: 'Eng. Mecânica, Ciência da Computação', en: 'Mech. Engineering, Computer Science' },
  },
  { label: { pt: 'Local', en: 'Location' }, value: { pt: 'Curitiba, Brasil', en: 'Curitiba, Brazil' } },
  { label: { pt: 'Revisão', en: 'Revision' }, value: { pt: 'dez/2026', en: 'Dec 2026' } },
]

export const about = {
  paragraphs: [
    {
      pt: 'Comecei como projetista mecânico, desenhando máquinas e acompanhando a fabricação com equipes de mecânica, elétrica e automação. Foi ali que aprendi a levantar requisitos, seguir normas e documentar cada decisão.',
      en: 'I started out as a mechanical designer, drawing machines and following their manufacture with mechanical, electrical and automation teams. That is where I learned to gather requirements, follow standards and document every decision.',
    },
    {
      pt: 'Em 2022 migrei para software. Fiz o bootcamp full stack da Kenzie Academy, fui monitor de ensino e trabalhei como desenvolvedor full stack na 112H Group, com React, Node.js, Django e visão computacional.',
      en: 'In 2022 I moved into software. I completed the Kenzie Academy full-stack bootcamp, worked as a teaching assistant and then as a full-stack developer at 112H Group, with React, Node.js, Django and computer vision.',
    },
    {
      pt: 'Hoje curso Ciência da Computação na PUCPR. Em duas bolsas de pesquisa PIBITI/CNPq, trabalhei com segmentação semântica e com medição 3D de feridas. Uma pesquisa já virou artigo publicado, e a outra está em análise.',
      en: 'Today I study Computer Science at PUCPR. Through two PIBITI/CNPq research grants I worked on semantic segmentation and 3D wound measurement. One project is already a published paper, and the other is under review.',
    },
    {
      pt: 'Procuro vagas em desenvolvimento de software, dados e visão computacional.',
      en: "I'm looking for roles in software development, data and computer vision.",
    },
  ] satisfies L[],
}

export const skills: { group: L; items: string[] }[] = [
  {
    group: { pt: 'Back-end', en: 'Back-end' },
    items: ['Java', 'Python', 'Django', 'FastAPI', 'PHP', 'Laravel', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    group: { pt: 'Front-end', en: 'Front-end' },
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    group: { pt: 'Dados e IA', en: 'Data and AI' },
    items: ['Hadoop', 'Spark', 'Pandas', 'PyTorch', 'Keras', 'TensorFlow', 'OpenCV'],
  },
  {
    group: { pt: 'Bancos e ferramentas', en: 'Databases and tools' },
    items: ['PostgreSQL', 'MySQL', 'Git', 'Docker', 'Linux', 'Streamlit'],
  },
]

export const languages: { name: L; level: L }[] = [
  { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'nativo', en: 'native' } },
  { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'avançado', en: 'advanced' } },
  { name: { pt: 'Francês', en: 'French' }, level: { pt: 'intermediário', en: 'intermediate' } },
]

export const experience: TimelineItem[] = [
  {
    period: { pt: 'set/2025 – ago/2026', en: 'Sep 2025 – Aug 2026' },
    title: { pt: 'Bolsista de iniciação tecnológica (PIBITI/CNPq)', en: 'Research grant holder (PIBITI/CNPq)' },
    org: 'PUCPR',
    detail: {
      pt: 'Ferramenta computacional para medição de feridas com fotogrametria e imagem térmica.',
      en: 'Computational tool for measuring wounds with photogrammetry and thermal imaging.',
    },
  },
  {
    period: { pt: 'jul/2024 – jul/2025', en: 'Jul 2024 – Jul 2025' },
    title: { pt: 'Bolsista de iniciação tecnológica (PIBITI/CNPq)', en: 'Research grant holder (PIBITI/CNPq)' },
    org: 'PUCPR',
    detail: {
      pt: 'Visão computacional aplicada à acessibilidade: segmentação semântica de dispositivos de mobilidade.',
      en: 'Computer vision for accessibility: semantic segmentation of mobility aids.',
    },
  },
  {
    period: { pt: 'jul/2023 – abr/2024', en: 'Jul 2023 – Apr 2024' },
    title: { pt: 'Desenvolvedor web full stack', en: 'Full-stack web developer' },
    org: '112H Group',
    detail: {
      pt: 'Front-end em React, back-end em Django e Node.js, scripts Python de coleta e tratamento de dados e manutenção de ferramentas de visão computacional.',
      en: 'React front-end, Django and Node.js back-end, Python scripts for data collection and cleaning, and maintenance of computer vision tools.',
    },
  },
  {
    period: { pt: 'jan/2023 – mai/2023', en: 'Jan 2023 – May 2023' },
    title: { pt: 'Monitor de ensino', en: 'Teaching assistant' },
    org: 'Kenzie Academy Brasil',
    detail: {
      pt: 'Revisão de atividades em JavaScript, HTML e CSS, correção de bugs e aplicação de testes técnicos.',
      en: 'Reviewed JavaScript, HTML and CSS assignments, fixed bugs and ran technical tests.',
    },
  },
  {
    period: { pt: '2007 – 2012', en: '2007 – 2012' },
    title: { pt: 'Projetista mecânico e analista de projetos jr.', en: 'Mechanical designer and junior project analyst' },
    org: 'Gasparini do Brasil',
    detail: {
      pt: 'Projeto de máquinas e equipamentos em SolidWorks, Inventor e AutoCAD, adequação a normas e coordenação de equipes na fabricação.',
      en: 'Designed machines and equipment in SolidWorks, Inventor and AutoCAD, brought designs up to standards and coordinated manufacturing teams.',
    },
  },
]

export const education: TimelineItem[] = [
  {
    period: { pt: '2024 – 2027', en: '2024 – 2027' },
    title: { pt: 'Bacharelado em Ciência da Computação (em andamento)', en: 'BSc in Computer Science (in progress)' },
    org: 'PUCPR',
  },
  {
    period: { pt: '2022 – 2023', en: '2022 – 2023' },
    title: { pt: 'Desenvolvimento Web Full Stack', en: 'Full-Stack Web Development' },
    org: 'Kenzie Academy Brasil',
  },
  {
    period: { pt: '2008 – 2018', en: '2008 – 2018' },
    title: { pt: 'Bacharelado em Engenharia Mecânica', en: 'BEng in Mechanical Engineering' },
    org: 'Universidade Positivo',
  },
  {
    period: { pt: '2001 – 2006', en: '2001 – 2006' },
    title: { pt: 'Técnico em Mecânica', en: 'Mechanical Technician' },
    org: 'UTFPR',
  },
]

export const publications: Publication[] = [
  {
    authors: 'Luna Romero, S. F.; Gouveia, R.; Souza, M. A.',
    title: {
      pt: 'Enhancing Semantic Segmentation for Urban Accessibility Using High-Fidelity Synthetic Data',
      en: 'Enhancing Semantic Segmentation for Urban Accessibility Using High-Fidelity Synthetic Data',
    },
    venue: {
      pt: 'Ingenius, Revista de Ciencia y Tecnología, n.º 35, pp. 122–137, 2026',
      en: 'Ingenius, Revista de Ciencia y Tecnología, no. 35, pp. 122–137, 2026',
    },
    href: 'https://doi.org/10.17163/ings.n35.2026.09',
  },
  {
    // Troque pela referência completa (autores, título, revista e DOI) quando o artigo for publicado.
    title: {
      pt: 'Artigo sobre medição 3D de feridas sem contato, com fotogrametria e imagem térmica',
      en: 'Paper on contactless 3D wound measurement with photogrammetry and thermal imaging',
    },
    venue: { pt: 'Artigo submetido', en: 'Submitted paper' },
    status: { pt: 'Em análise', en: 'Under review' },
  },
]

/** Textos fixos da interface. */
export const ui = {
  /** Título da aba e descrição da página. O index.html tem a versão em português para quem não roda JS. */
  pageTitle: { pt: 'Renato Gouveia · Desenvolvedor full stack', en: 'Renato Gouveia · Full-stack developer' },
  pageDescription: {
    pt: 'Portfólio de Renato Gouveia: desenvolvedor full stack com formação em Engenharia Mecânica. Projetos em web, dados e visão computacional.',
    en: 'Portfolio of Renato Gouveia: full-stack developer with a mechanical engineering background. Projects in web, data and computer vision.',
  },
  nav: {
    label: { pt: 'Seções', en: 'Sections' },
    projects: { pt: 'Projetos', en: 'Projects' },
    about: { pt: 'Sobre', en: 'About' },
    experience: { pt: 'Experiência', en: 'Experience' },
    publications: { pt: 'Publicações', en: 'Publications' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  langGroup: { pt: 'Idioma', en: 'Language' },
  darkMode: { pt: 'Modo escuro', en: 'Dark mode' },
  newTab: { pt: 'abre em nova aba', en: 'opens in a new tab' },
  stack: { pt: 'Tecnologias usadas', en: 'Tech stack' },
  seeProjects: { pt: 'Ver projetos', en: 'See projects' },
  downloadCv: { pt: 'Baixar currículo', en: 'Download résumé' },
  projectsTitle: { pt: 'Projetos', en: 'Projects' },
  projectsLead: {
    pt: 'Projetos de web, dados e visão computacional. Em cada um, conto qual foi a minha parte.',
    en: 'Projects across web, data and computer vision. Each one says which part was mine.',
  },
  openProject: { pt: 'Ver detalhes', en: 'See details' },
  close: { pt: 'Fechar', en: 'Close' },
  problem: { pt: 'O problema', en: 'The problem' },
  whatIDid: { pt: 'O que eu fiz', en: 'What I built' },
  highlights: { pt: 'Destaques', en: 'Highlights' },
  context: { pt: 'Contexto', en: 'Context' },
  team: { pt: 'Equipe', en: 'Team' },
  period: { pt: 'Período', en: 'Period' },
  aboutTitle: { pt: 'Sobre', en: 'About' },
  skillsTitle: { pt: 'Tecnologias', en: 'Tech' },
  languagesTitle: { pt: 'Idiomas', en: 'Languages' },
  experienceTitle: { pt: 'Experiência', en: 'Experience' },
  educationTitle: { pt: 'Formação', en: 'Education' },
  publicationsTitle: { pt: 'Publicações', en: 'Publications' },
  contactTitle: { pt: 'Contato', en: 'Contact' },
  contactLead: {
    pt: 'Está contratando ou quer conversar sobre algum projeto? Escreva para mim.',
    en: "Hiring, or want to talk about a project? Write to me.",
  },
  footer: {
    pt: 'Feito com React e TypeScript. Código no GitHub.',
    en: 'Built with React and TypeScript. Code on GitHub.',
  },
  skipToContent: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
}
