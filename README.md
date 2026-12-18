# Aurelian

Vitrine de alfaiataria sob medida com coleções, produtos e atendimento.

## Como explorar

Explore as coleções e compare as peças em destaque. A seção de alfaiataria apresenta o processo antes do contato.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/CollectionsSection.tsx`](src/components/CollectionsSection.tsx)
- [Dependências e comandos](package.json)

Revise os produtos em ProductsSection junto com as coleções e confira os recortes das fotos nas transições de rolagem.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
