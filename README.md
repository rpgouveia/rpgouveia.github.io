# rpgouveia.github.io

Portfólio pessoal de Renato Gouveia, em português e inglês.
Personal portfolio of Renato Gouveia, in Portuguese and English.

**Site:** https://rpgouveia.github.io

## Stack

React 19, TypeScript e Vite. CSS próprio, sem framework de UI. Fonte Archivo (variável, servida pelo próprio site). Tema claro e escuro: segue o sistema, com um botão no topo para trocar; as cores ficam nas variáveis do início de `src/styles.css`. Publicação automática no GitHub Pages via GitHub Actions.

## Rodar localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # checa os tipos e gera dist/
npm run preview  # serve o dist/ gerado
```

## Editar o conteúdo

Todo o texto fica em `src/content/`, separado dos componentes:

| Arquivo | O que tem |
|---|---|
| `src/content/projects.ts` | Os projetos em destaque, na ordem do site |
| `src/content/site.ts` | Topo, carimbo, Sobre, tecnologias, experiência, formação, publicações, contato e textos da interface |

Cada texto tem as versões `pt` e `en`. O TypeScript avisa se faltar uma delas.

**Currículo em PDF:** coloque o arquivo em `public/` e preencha `cvUrl` em `src/content/site.ts` (por exemplo, `'/renato-gouveia-cv.pdf'`). Com `null`, o botão não aparece.

## Links úteis

- `https://rpgouveia.github.io/?lang=en` abre o site direto em inglês.
- `https://rpgouveia.github.io/#projeto-<id>` abre um projeto direto (os ids estão em `projects.ts`, por exemplo `#projeto-open-flights`).

## Publicação

O workflow `.github/workflows/deploy.yml` gera o site e publica no GitHub Pages a cada push na `main`. Em **Settings → Pages**, a opção **Source** precisa estar em **GitHub Actions**.
