# Landing page profissional

Página profissional feita com **React + Vite** (JavaScript) e CSS puro.

- **Página publicada (Vercel):** https://landing-page-profissional-rho.vercel.app
- **Print da página:** [Tela inicial do projeto](public/ilustracao-inicio.svg)

## Como rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Estrutura

```
public/            imagens e favicon
src/
  dados.js         todo o conteúdo da página (textos, projetos, contatos)
  App.jsx          junta todas as seções
  estilos.css      estilos (CSS puro)
  componentes/     um componente para cada seção + CardProjeto
index.html         título, descrição e favicon
```

## Como editar o conteúdo

Todo o texto fica em `src/dados.js`. Procure por `TROCAR` e substitua pelos seus links reais antes de publicar.
