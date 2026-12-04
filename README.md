# DevArticles

Blog de artigos e tutoriais para desenvolvedores, construído com Next.js 16 e TypeScript.

## Sobre o projeto

O **DevArticles** é uma publicação editorial sobre desenvolvimento web. Os artigos são organizados por assunto, podem ser pesquisados e cada um tem uma página de leitura com título, autor, data de publicação, tempo de leitura, imagem de capa e conteúdo completo.

A identidade visual é inspirada no **cianótipo**, a cópia azul usada em plantas de engenharia: papel frio, tinta azul-noite, imagens exibidas em tons de azul que revelam as cores ao passar o mouse, e um amarelo de marca-texto reservado para seleção de texto e termos encontrados na busca.

## Funcionalidades

- **Página inicial** com artigo principal em destaque, destaques editoriais, índice de assuntos e arquivo completo
- **Página do artigo** (`/artigos/[slug]`) com barra de progresso de leitura, metadados laterais e sugestões de "Continue lendo"
- **Categorias** (`/categorias/[slug]`): Front-end, CSS, Back-end, Ferramentas e Qualidade
- **Pesquisa** (`/busca?q=`):
  - busca no título, texto, autor e assunto, sem diferenciar acentos e maiúsculas
  - trecho do artigo onde o termo aparece, com o termo destacado
  - filtro por assunto e ordenação por relevância ou data (`?categoria=`, `?ordem=recentes`)
  - estados de carregamento (skeleton), sem resultados (com sugestões) e sem termo
- **Header** com navegação por assunto, botão de pesquisa e menu mobile
- **Página 404** personalizada
- **Tema claro e escuro**, seguindo a preferência do sistema
- Geração estática das páginas de artigos e categorias com `generateStaticParams`
- Metadados dinâmicos com Open Graph por artigo
- Acessibilidade: link para pular ao conteúdo, foco visível e respeito a `prefers-reduced-motion`

## Tecnologias

- [Next.js 16](https://nextjs.org/) — framework React com App Router
- [React 19](https://react.dev/) — biblioteca de interfaces
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [CSS Modules](https://github.com/css-modules/css-modules) — estilos com escopo por componente
- [React Compiler](https://react.dev/learn/react-compiler) — otimização automática de re-renderizações
- `next/font` — fontes Bricolage Grotesque (títulos e interface) e Newsreader (leitura)
- `next/image` — imagens otimizadas, servidas a partir do Unsplash

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx                # Layout global (fontes, Header e Footer)
│   ├── page.tsx                  # Página inicial
│   ├── not-found.tsx             # Página 404
│   ├── listing.module.css        # Estilos compartilhados por categorias e 404
│   ├── artigos/[slug]/page.tsx   # Página do artigo
│   ├── categorias/[slug]/page.tsx # Página de cada assunto
│   ├── busca/
│   │   ├── page.tsx              # Resultados, filtros e estados da pesquisa
│   │   ├── SearchHeader.tsx      # Cabeçalho da pesquisa (termo e contagem)
│   │   └── loading.tsx           # Skeleton exibido durante o carregamento
│   └── components/
│       ├── Card/                 # Artigo em diferentes formatos (destaque, linha, texto)
│       ├── CategoryIndex/        # Índice de assuntos da página inicial
│       ├── Footer/               # Rodapé
│       ├── Grid/                 # Lista editorial de artigos
│       ├── Header/               # Cabeçalho, navegação e menu mobile
│       ├── Hero/                 # Artigo principal da página inicial
│       ├── Highlight/            # Destaque dos termos buscados
│       ├── Print/                # Imagem com efeito cianótipo
│       ├── ReadingProgress/      # Barra de progresso de leitura
│       ├── SearchForm/           # Campo da página de pesquisa
│       ├── SearchTransition/     # Estado pendente ao filtrar e ordenar
│       └── Title/                # Título de seção
├── lib/
│   ├── artigos.js                # Dados estáticos dos artigos
│   └── blog.ts                   # Categorias, busca, datas e tempo de leitura
├── styles/
│   └── globals.css               # Tokens de cor e tipografia, tema escuro
└── types/
    └── types.ts                  # Interfaces TypeScript
```

## Como rodar

**Pré-requisitos:** Node.js 20.9 ou superior (exigido pelo Next.js 16)

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts disponíveis

| Comando         | Descrição                                 |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Inicia o servidor de desenvolvimento      |
| `npm run build` | Gera o build de produção                  |
| `npm run start` | Inicia o servidor com o build de produção |

## Autor

Desenvolvido por Anne Carolayne - Aluno de Desenvolvimento Full Stack em Python
