# React em componentes

Uma primeira aplicação React criada com Vite para praticar JSX, componentes funcionais, props e listas.

## Executar localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Componentes

- `Header`: apresenta a identidade e o título da aplicação.
- `Footer`: mostra o texto de rodapé.
- `Card`: recebe número, título, descrição e categoria por props.
- `Lista`: recebe um array de strings e renderiza cada item com `.map()` e uma `key` única.
- `App`: compõe os componentes dentro de um único Fragment.

Os componentes estão organizados em `src/components`, cada um em sua própria pasta.

## Reflexão: abordagem imperativa e declarativa

Na abordagem imperativa, comum no JavaScript puro, descrevemos passo a passo como encontrar elementos no DOM, alterar seu conteúdo, criar nós e atualizar a tela. Conforme a interface cresce, é necessário controlar manualmente cada alteração e manter o DOM sincronizado com os dados.

No React, a abordagem é declarativa: descrevemos como a interface deve ser para determinado estado e quais dados cada componente recebe. Quando os dados mudam, o React calcula a atualização necessária e mantém a interface sincronizada, deixando a composição e a reutilização de componentes mais simples.

O Virtual DOM é uma representação leve da interface em memória. Ao renderizar novamente, o React compara essa representação com a anterior (reconciliação) e aplica ao DOM real somente as mudanças necessárias, em vez de reconstruir manualmente toda a página. Isso reduz operações desnecessárias no DOM, que são mais custosas, e ajuda a manter a interface consistente; a otimização vem dessas atualizações direcionadas, não de o Virtual DOM ser sempre mais rápido em qualquer situação.

## Repositório

Publique este projeto em sua conta GitHub e adicione aqui o link do repositório.
