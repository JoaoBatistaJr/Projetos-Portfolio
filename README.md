# Projetos Portfolio

> Catálogo visual de projetos que consulta e apresenta repositórios públicos do GitHub, com filtros por linguagem e busca.

![Prévia do Projetos Portfolio](./assets/preview.webp)

## Sobre o projeto

O Projetos Portfolio é uma aplicação desenvolvida para reunir e apresentar projetos publicados no GitHub em um catálogo visual organizado.

A interface permite explorar os repositórios por meio de filtros de linguagem e busca por nome, facilitando a navegação e a descoberta dos projetos.

A aplicação utiliza a API REST do GitHub para obter os dados dos repositórios e apresentá-los em uma interface própria.

## Funcionalidades

- Listagem automática de repositórios públicos do GitHub.
- Filtros por linguagem de programação.
- Busca de projetos por nome.
- Exibição da quantidade de projetos encontrados.
- Cards com informações e links para os repositórios.
- Cache de respostas da API para otimizar as consultas.

## Tecnologias

- Next.js 15
- React 19
- JavaScript
- GitHub REST API
- CSS

## Estrutura

```text
pages/
  _app.js
  index.js
  api/
    repos.js
public/
styles/
  globals.css
assets/
  preview.webp
```

## Como executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` para visualizar a aplicação.

Para gerar a versão de produção:

```bash
npm run build
npm start
```

## Rotas

- `/` — Catálogo de repositórios.
- `/api/repos` — Endpoint responsável por consultar os repositórios públicos do GitHub.

## Autor

**João Batista dos Santos Júnior**

- [GitHub](https://github.com/joaobatistajr)
- [LinkedIn](https://www.linkedin.com/in/jbjunior03/)
- [Portfólio](https://juniorsantos.dev.br/)
