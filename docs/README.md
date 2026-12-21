# Documentação do React ToDo

## Visão geral

O React ToDo é uma aplicação de gerenciamento de tarefas executada no navegador. Seu objetivo é demonstrar o uso de React para construir uma interface interativa, organizar estado, persistir informações e criar uma experiência responsiva.

O projeto surgiu de uma lista simples e foi evoluído para incluir conclusão de tarefas, filtros, edição, validação, limpeza em lote e persistência local.

![Interface da aplicação](./ToDo.png)

## Demonstração

A tela principal apresenta:

- Campo para cadastrar ou editar uma tarefa.
- Contador de tarefas pendentes.
- Filtros Todas, Pendentes e Concluídas.
- Lista de tarefas com ações de conclusão, edição e exclusão.
- Resumo das tarefas pendentes.
- Botão para limpar as tarefas concluídas.

## Fluxo de uso

### Criar uma tarefa

1. Digite o texto no campo principal.
2. Pressione Enter ou clique no botão de adicionar.
3. A tarefa é adicionada ao estado e persistida no navegador.

Tarefas vazias não são adicionadas. Textos repetidos, ignorando diferenças entre maiúsculas e minúsculas, também são bloqueados.

### Editar uma tarefa

1. Passe o cursor sobre a tarefa ou utilize o botão de foco do teclado.
2. Clique no botão de edição.
3. O texto é carregado no campo principal.
4. Confirme a alteração ou cancele a edição.

### Concluir uma tarefa

Clique no círculo à esquerda da tarefa para alterar seu estado. Tarefas concluídas recebem marcação visual e podem ser filtradas ou removidas em conjunto.

### Filtrar tarefas

Os filtros disponíveis são derivados da lista completa:

- **Todas:** exibe tarefas pendentes e concluídas.
- **Pendentes:** exibe apenas tarefas ainda não concluídas.
- **Concluídas:** exibe apenas tarefas concluídas.

## Modelo de dados

Cada tarefa possui o formato:

```js
{
  id: "identificador-unico",
  text: "Descrição da tarefa",
  completed: false
}
```

O campo `id` permite identificar tarefas sem depender da posição dentro da lista. O campo `completed` representa o status da tarefa.

## Gerenciamento de estado

O componente principal utiliza Hooks do React:

- `useState` mantém a lista, o texto do formulário, o item em edição e o filtro ativo.
- `useEffect` persiste a lista no `localStorage` sempre que ela muda.
- `useRef` permite devolver o foco ao campo de texto após cadastrar ou editar.

Alterações na lista são feitas com atualizações funcionais para preservar a versão mais recente do estado.

## Persistência

Os dados são registrados em:

```text
localStorage["taskList"]
```

Como o armazenamento é local ao navegador, as tarefas permanecem depois de atualizar ou fechar a página. Limpar os dados do site remove a lista.

## Estrutura da interface

A interface utiliza uma hierarquia visual simples:

- Container central com largura limitada.
- Cabeçalho com título e contador.
- Formulário de entrada.
- Navegação por filtros.
- Lista com linhas separadas.
- Rodapé com quantidade pendente e ação de limpeza.

Os estilos são responsivos e reduzem o espaçamento em telas menores. A regra `prefers-reduced-motion` reduz animações para pessoas que configuraram essa preferência no sistema.

## Arquivos principais

### `src/main.jsx`

Inicializa a aplicação React e monta o componente `App` no elemento `#root`.

### `src/App.jsx`

Contém:

- Estado da aplicação.
- Regras de validação.
- Operações de criação, edição, conclusão e exclusão.
- Filtros.
- Persistência no `localStorage`.
- Estrutura semântica da interface.

### `src/App.css`

Contém:

- Variáveis e estilos globais.
- Layout responsivo.
- Estados de hover e foco.
- Feedback visual de tarefas concluídas.
- Estados vazios.
- Adaptação para telas menores.

## Execução

```bash
npm install
npm run dev
```

Validação local:

```bash
npm run lint
npm run build
npm run preview
```

## Possíveis evoluções

Melhorias naturais para uma próxima versão seriam:

- Categorias ou tags.
- Datas de vencimento.
- Ordenação por prioridade.
- Busca por texto.
- Integração com uma API.
- Persistência em banco de dados.
- Testes automatizados de componentes e regras.
- Drag and drop para reordenar tarefas.
- Temas claro e escuro.

## Roteiro curto para entrevista

O projeto pode ser apresentado em três partes:

1. **React e componentização:** o componente principal organiza entrada, estado, filtros e operações sobre tarefas.
2. **Estado e persistência:** Hooks controlam o fluxo da interface e `localStorage` mantém os dados entre sessões.
3. **Qualidade da experiência:** validações, estados vazios, responsividade e atributos de acessibilidade tornam o uso mais previsível.
