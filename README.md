# Mendes & Associados

Site institucional de um escritório de advocacia, com cinco páginas: Início, Sobre, Áreas de Atuação, Equipe e Contato. Projeto fictício, criado como peça de portfólio.

## Tecnologias

- TanStack Start (roteamento por arquivos e SSR)
- React 19 e TypeScript
- Tailwind CSS 4 e componentes Radix UI
- Vite, com Nitro no build

## Como rodar

```sh
bun install   # ou npm install
bun run dev   # ou npm run dev
```

Outros comandos: `build`, `preview`, `lint`, `format` e `test`.

## Estrutura

- `src/routes/`: uma página por arquivo
- `src/components/site/`: cabeçalho, rodapé, hero de página e dados do site
- `src/components/ui/`: componentes de interface reutilizáveis
- `src/styles.css`: tokens de cor e tipografia
