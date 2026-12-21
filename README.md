# React ToDo

Aplicação web de gerenciamento de tarefas desenvolvida com React e Vite. O projeto permite criar, editar, concluir, excluir e filtrar tarefas em uma interface responsiva, mantendo os dados no navegador.

![Interface da aplicação](./docs/ToDo.png)

## Funcionalidades

- Cadastro de novas tarefas.
- Validação contra textos vazios e duplicados.
- Edição de tarefas existentes.
- Marcação de tarefas como pendentes ou concluídas.
- Filtros para todas, pendentes e concluídas.
- Remoção individual e limpeza das tarefas concluídas.
- Contador de tarefas pendentes.
- Persistência automática com `localStorage`.
- Estados vazios e interface adaptada para dispositivos móveis.
- Controles acessíveis com rótulos para leitores de tela.

## Tecnologias

- React 19
- Vite 8
- JavaScript
- CSS
- React Icons
- ESLint

## Como executar

Pré-requisitos:

- Node.js
- npm

Instalação e execução:

```bash
npm install
npm run dev
```

Depois, acesse a URL informada pelo Vite, normalmente `http://localhost:5173`.

## Comandos disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera a versão de produção em dist/
npm run preview  # serve localmente o build de produção
npm run lint     # executa a análise estática do código
```

## Estrutura do projeto

```text
src/
├── App.jsx       # estado e regras da aplicação
├── App.css       # estilos e responsividade
└── main.jsx      # ponto de entrada do React
docs/
└── ToDo.png      # screenshot da interface
```

## Persistência dos dados

A lista é armazenada na chave `taskList` do `localStorage`. Os dados são convertidos em JSON e atualizados sempre que o estado das tarefas muda.

O aplicativo também converte o formato antigo de tarefas, que era composto apenas por strings, para o formato atual, permitindo manter a compatibilidade com dados já salvos.

## Pontos técnicos relevantes

- Componentização baseada em funções e Hooks.
- Estado gerenciado com `useState`.
- Persistência sincronizada com `useEffect`.
- Referência ao campo de texto com `useRef`.
- Atualizações baseadas no estado anterior para evitar inconsistências.
- IDs únicos para representar cada tarefa e evitar problemas com índices.
- Filtros derivados do estado, sem duplicar dados.
- Uso de `aria-label` e `aria-pressed` para melhorar a acessibilidade.

Para uma explicação detalhada voltada à apresentação ou entrevista, consulte [a documentação do projeto](./docs/README.md).