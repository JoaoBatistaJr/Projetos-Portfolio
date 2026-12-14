# Projetos Portfolio

Aplicação Next.js que lista repositórios públicos do GitHub e apresenta uma página de links com projetos selecionados.

## Começar

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>. Para validar a versão de produção, use `npm run build` e `npm start`.

## Rotas

- `/`: catálogo de repositórios, com busca e filtros por linguagem.
- `/links`: apresentação, projetos em destaque e links sociais.
- `/api/repos`: endpoint que consulta os repositórios públicos no GitHub.

## Estrutura

```text
data/
  links-content.js       Conteúdo editável da página /links
  repos-snapshot.json    Snapshot local antigo; não é usado pela aplicação
pages/
  _app.js                Ponto de entrada compartilhado e estilos globais
  index.js               Catálogo de repositórios (/)
  links.js               Página de links (/links)
  api/
    repos.js             Endpoint da API (/api/repos)
public/                  Arquivos estáticos servidos diretamente
styles/
  globals.css            Estilos globais e do catálogo
  links.css              Estilos específicos da página /links
```

O diretório `.next/` é gerado pelo Next.js durante o build e está ignorado pelo Git; não edite nem versione seu conteúdo. A aplicação não tem configuração própria de internacionalização (`i18n`).

## Atualizar o conteúdo de `/links`

Edite `data/links-content.js` para alterar o texto de apresentação, projetos em destaque, tecnologias, imagens e redes sociais. A estrutura e os componentes da página ficam em `pages/links.js`; os estilos, em `styles/links.css`.

## Catálogo de repositórios

A página inicial obtém os repositórios por meio de `/api/repos`. A resposta é armazenada em cache pelo Vercel por uma hora. Para alterar a interface, edite `pages/index.js` e `styles/globals.css`.

## Stack

- Next.js 15
- React 19
- GitHub REST API
