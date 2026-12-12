# Desenvolvimento de Interfaces Dinâmicas e Reativas — Atividades Acadêmicas

## Link do Deploy (Projeto Final)

[https://interfaces-dinamicas-reativas.vercel.app](https://interfaces-dinamicas-reativas.vercel.app)

Para executar o Projeto Final localmente:

```bash
git clone https://github.com/arthuraraujoslz/interfaces-dinamicas-reativas.git
cd interfaces-dinamicas-reativas/semana_15_16
npm install
npm run dev
```

Este repositório contém as soluções dos desafios e projetos desenvolvidos para a disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas, cobrindo desde os fundamentos de React, sintaxe JSX e componentização até a criação de Design Systems reutilizáveis com Tailwind CSS.

## Sobre o Projeto

O objetivo deste repositório é consolidar o aprendizado prático em desenvolvimento front-end reativo, aplicando boas práticas de organização de componentes, passagem de propriedades (`props`), renderização dinâmica e estilização utilitária exigidas nas atividades da disciplina.

## Etapas do Projeto

### Semana 08 — Fundamentos de React e Componentes
Primeira aplicação React criada com Vite (`semana_08/`), estruturada com componentes funcionais organizados em `src/components/`:
- **Estrutura Base e Limpeza:** Remoção do *boilerplate* inicial do Vite e organização modular dos componentes.
- **Componentes Base (`Header`, `Footer` e `Card`):** Criação de cabeçalho com título, rodapé e cartões reutilizáveis recebendo dados via `props`.
- **Renderização Dinâmica (`Lista`):** Componente que recebe um array de strings via `props` e renderiza uma lista (`<ul>`) com `.map()` e prop `key` única para cada item.
- **Composição (`App`):** Integração dos componentes utilizando React Fragments (`<> </>`) como elemento raiz único.

### Semana 09 — Design System com Tailwind CSS
Biblioteca de componentes de interface reutilizáveis (`semana_09/`), configurada com Tailwind CSS apontando para a pasta `src`:
- **Componentes de UI (`Button`, `Badge` e `Input`):** Criação de elementos estilizados com classes utilitárias e variações visuais controladas por `props` (como `variant="primary"` e `variant="danger"`).
- **Refatoração (`Card`):** Adaptação do componente da Semana 08 para utilizar exclusivamente classes do Tailwind CSS.
- **Feedback Visual (`Alert`):** Componente dinâmico com suporte às variantes `success`, `error` e `warning`, alternando cores de fundo e texto conforme as propriedades recebidas.

### Semana 10 — Interatividade e useState
Aplicação React interativa (`semana_10/`) construída com Vite e Tailwind CSS:
- **Contador (`Contador`):** Demonstra o ciclo de re-renderização do React com `useState(0)` e ações de incrementar, decrementar e zerar.
- **Carrinho de Compras (`Carrinho`):** Renderiza um catálogo estático com `.map()`, adiciona itens imutavelmente usando spread operator (`[...carrinho, novoItem]`), remove itens com `.filter()` e calcula o total como estado derivado com `.reduce()`.
- **Checkout Controlado:** Valida o campo de nome na submissão, exibindo feedback visual de erro ou confirmação e limpando o carrinho após um pedido válido.

### Semana 11 — Lifting State Up e useEffect
Gerenciador de tarefas (`semana_11/`) usando React, Vite e Tailwind CSS:
- **Estado Elevado (`App`):** Centraliza tarefas e filtro no componente pai, distribuindo dados e callbacks para os componentes irmãos `Formulario` e `Lista`.
- **Sincronização da Aba:** Um `useEffect` monitora as tarefas e atualiza o `document.title` com a quantidade de pendências ou a confirmação de conclusão total.
- **Timer de Sessão:** Um intervalo controlado por `useEffect` contabiliza a duração da sessão e executa cleanup ao desmontar o componente.

### Semana 12 — React Router e SPA
Aplicação de página única (`semana_12/`) com React Router e Tailwind CSS:
- **Navegação Multi-página:** O `BrowserRouter` organiza as rotas de Home e Listagem, com `NavLink` indicando visualmente a rota ativa.
- **Layout Reutilizável:** O componente `Layout` concentra navegação e rodapé, enquanto o `Outlet` renderiza cada rota filha sem repetir a estrutura.
- **Rota Dinâmica:** A rota `/item/:id` usa `useParams` para encontrar dados na fonte única `ITENS` e exibir os detalhes de cada item.

### Semana 13 — Consumo de API Pública
Buscador de Pokémon (`semana_13/`) usando React, Vite, Tailwind CSS e a PokeAPI:
- **Integração Assíncrona:** Uma única função com `fetch`, `async/await`, `try/catch/finally` atende o carregamento inicial e as buscas do formulário.
- **Estados de Requisição:** A interface trata visualmente `loading`, `error` e `success`, exibindo sprite oficial, dados físicos, tipos e atributos base do Pokémon.
- **Não Encontrado:** Respostas `404` e buscas vazias mostram uma mensagem amigável com botão para limpar o estado e iniciar nova pesquisa.

### Semana 14 — Entrega Parcial do Projeto Final (Portfólio)
Portfólio modular (`semana_14/`) criado com React, Vite, Tailwind CSS e React Router:
- **Arquitetura Limpa:** A organização separa `components`, `pages`, `services`, `contexts` e `hooks`, preservando responsabilidades bem definidas.
- **Tema Persistente:** O `ThemeContext` controla o tema claro/escuro, aplica a classe `dark` ao documento e salva a preferência no `localStorage`.
- **Projetos Dinâmicos:** Um serviço e custom hook conectam a página de projetos à API pública do GitHub para listar automaticamente os repositórios.

### Semana 15/16 — Deploy e Documentação (Projeto Final)
Versão final e polida do portfólio (`semana_15_16/`) pronta para publicação:
- **Tecnologias:** React, Vite, Tailwind CSS, React Router, Context API e Fetch API, integrados em uma SPA responsiva com tema persistente e projetos carregados da GitHub API.
- **Fallback de SPA:** Os arquivos `vercel.json` e `public/_redirects` redirecionam rotas internas para `index.html`, evitando erros 404 ao recarregar páginas como `/projetos` e `/contato` em produção.
- **Prints de Tela (Desktop e Mobile):**

<img src="./docs/desktop.png" alt="Versão Desktop" width="540" />

<img src="./docs/mobile.png" alt="Versão Mobile" width="230" />

## Reflexões Técnicas (Para Pensar)

### Semana 08 — Abordagem Imperativa vs. Declarativa e o Virtual DOM
- **Imperativa vs. Declarativa:** Na abordagem imperativa (JavaScript puro com manipulação direta do DOM), é necessário programar cada passo de *como* alterar a tela (selecionar nós, criar elementos e atualizar atributos manualmente). Na abordagem declarativa do React, descreve-se apenas *o que* deve ser renderizado para cada estado da aplicação, e o React gerencia as atualizações automaticamente.
- **Performance do Virtual DOM:** Alterar o DOM real diretamente exige recálculos custosos de layout no navegador. O React mantém uma cópia leve em memória (Virtual DOM), compara a nova árvore com a anterior (*diffing*) e aplica no DOM real apenas as alterações mínimas necessárias em lote.

### Semana 09 — Vantagens e Desvantagens do Tailwind CSS no React
- **Vantagens:** Agilidade na estilização direta no JSX sem alternar entre arquivos; ausência de conflitos de nomes de classes; facilidade para criar variantes dinâmicas via `props`; e geração de bundle final otimizado apenas com as classes utilizadas.
- **Desvantagens:** O código JSX pode ficar visualmente extenso quando há muitas classes acumuladas em um mesmo elemento, além de exigir familiaridade inicial com a nomenclatura das classes utilitárias.

### Semana 10 — Imutabilidade do Estado e Spread Operator
Não devemos mutar o estado diretamente com operações como `carrinho.push(item)` porque o React compara referências de memória para detectar mudanças. Ao alterar o mesmo array, sua referência é mantida e o React pode não identificar que precisa re-renderizar a interface. O spread operator em `[...carrinho, item]` cria um novo array, portanto uma nova referência, preservando a imutabilidade e permitindo que o React atualize a tela de forma previsível.

### Semana 11 — Dependências do useEffect e Fluxo do Lifting State Up
Omitir o array de dependências do `useEffect` faz com que o efeito execute após todas as renderizações do componente: na montagem inicial e em qualquer atualização de estado ou props. Se esse efeito atualizar algum estado, ele pode causar loops infinitos de renderização. No lifting state up, o estado compartilhado é movido para o componente pai comum mais próximo. O fluxo do React permanece unidirecional: os dados descem do pai para filhos e irmãos via `props`, enquanto os eventos sobem dos filhos para o pai por funções de callback também passadas via `props`.

### Semana 12 — Roteamento Tradicional vs. SPA com React Router
No roteamento tradicional do HTML, cada clique em um link faz uma nova requisição HTTP ao servidor, baixa um arquivo `.html` completo e recarrega toda a página, causando a sensação de tela piscando e a perda do estado mantido em memória. Em uma SPA com React Router, o navegador carrega um único `index.html` inicial e o JavaScript intercepta a mudança de URL pela History API, trocando apenas os componentes necessários de forma instantânea, sem recarregar a página e preservando o estado da aplicação.

### Semana 13 — useEffect para APIs, try/catch e response.ok
O `useEffect` é o local ideal para chamadas de API porque isola efeitos colaterais, como requisições externas, do ciclo puro de renderização do JSX. Assim, é possível controlar quando a chamada acontece, por exemplo somente uma vez na montagem com `[]`, sem provocar requisições infinitas a cada re-render. A API `fetch` só rejeita a Promise e chega ao `catch` em falhas de rede, como falta de internet, DNS ou bloqueio CORS; respostas HTTP `404` ou `500` ainda são consideradas concluídas. Por isso, checar `!response.ok` e lançar um erro manualmente garante que erros HTTP também sejam tratados pelo `try/catch` e exibidos com segurança ao usuário.

### Semana 14 — Separação de Responsabilidades (Pages, Components e Services)
Separar páginas (`pages`), componentes reutilizáveis (`components`) e lógica de API (`services`) aplica o princípio da responsabilidade única e evita código duplicado em um projeto React que está crescendo. Os `components` garantem consistência visual e reaproveitamento de interface em várias telas; as `pages` focam apenas na composição e no fluxo de cada rota; e os `services` isolam requisições HTTP e tratamento de erros em um único ponto. Essa estrutura facilita a manutenção, os testes e a troca de endpoints sem quebrar a interface.

### Semana 15/16 — Impacto de Projetos Documentados e Publicados no Portfólio
Ter um projeto publicado em produção comprova que o desenvolvedor sabe entregar uma aplicação real funcionando de ponta a ponta, e não apenas código local. Além disso, permite que qualquer pessoa teste a interface em segundos sem precisar configurar ambiente. O `README.md` costuma ser a primeira coisa que um recrutador ou líder técnico lê porque funciona como a vitrine e o cartão de visitas técnico do projeto: em poucos segundos, mostra qual problema o sistema resolve, quais tecnologias foram aplicadas, as decisões de arquitetura e o capricho na comunicação antes mesmo de alguém abrir uma linha de código.

## Arquivos do Repositório

- `semana_08/`: Projeto React (Vite) contendo `src/App.jsx` e os componentes `Header`, `Footer`, `Card` e `Lista` em `src/components/`.
- `semana_09/`: Projeto React (Vite + Tailwind CSS) contendo `tailwind.config.js` e os componentes `Button`, `Badge`, `Input`, `Card` e `Alert`.
- `semana_10/`: Projeto React (Vite + Tailwind CSS) com os componentes `Contador` e `Carrinho`, incluindo checkout controlado e validação.
- `semana_11/`: Projeto React (Vite + Tailwind CSS) com lifting state up, gerenciador de tarefas, sincronização de título e timer com cleanup.
- `semana_12/`: Projeto React (Vite + Tailwind CSS + React Router) com layout compartilhado, rotas aninhadas e detalhes dinâmicos por `id`.
- `semana_13/`: Projeto React (Vite + Tailwind CSS) que consome a PokeAPI com busca assíncrona, estados de requisição e tratamento de 404.
- `semana_14/`: Portfólio React (Vite + Tailwind CSS + React Router) com tema persistente, integração à GitHub API e arquitetura modular.
- `semana_15_16/`: Projeto Final do portfólio, polido e pronto para deploy, com fallbacks de SPA para Vercel e Netlify.
- `.gitignore`: Configuração para ignorar dependências locais (`node_modules/`) e arquivos de build.
- `README.md`: Documentação e estrutura explicativa completa do repositório.
