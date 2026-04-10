# Explicação da Fase 1 do projeto NOC Health

Este arquivo explica em detalhes o que foi feito na Fase 1 do projeto, que é a criação da estrutura base de um app React com Vite para o NOC Health.

## Objetivo da Fase 1

Criar um projeto inicial com Vite + React, organizar a estrutura de pastas e construir a base de arquivos para o app. Ainda não implementamos lógica de negócio, apenas a fundação para o desenvolvimento posterior.

## Passos executados

### 1. Criação do projeto Vite + React

Usei o comando:

```bash
npx create-vite@latest . --template react --yes
```

Isso inicializou o projeto no diretório `/workspaces/codespaces-blank` com o template React do Vite. A opção `--yes` permitiu aceitar automaticamente a criação no diretório atual.

### 2. Estrutura de pastas criada

Dentro de `src/` criei as seguintes pastas:

- `src/pages/` — páginas do app
- `src/components/` — componentes reutilizáveis
- `src/services/` — futura lógica de negócio e regras do app
- `src/storage/` — funções para acessar o `localStorage`

Além da estrutura, coloquei arquivos `.gitkeep` em `src/components/` e `src/services/` para garantir que as pastas fiquem no controle de versão mesmo vazias.

### 3. Páginas criadas

Criei arquivos de placeholder para cada página exigida:

- `src/pages/Home.jsx`
- `src/pages/Cadastro.jsx`
- `src/pages/Remedios.jsx`
- `src/pages/Saude.jsx`
- `src/pages/Historico.jsx`

Cada página exporta um componente React simples que renderiza um título e um parágrafo explicativo. Isso facilita a visualização inicial do app e serve como base para a Fase 2.

### 4. Utilitário de storage

Criei o arquivo `src/storage/storage.js` com duas funções:

- `getStore(key, fallback)` — lê um valor do `localStorage`, faz `JSON.parse` e retorna um fallback se não existir ou se houver erro.
- `setStore(key, value)` — salva um valor no `localStorage` usando `JSON.stringify`.

Essas funções são a base para o armazenamento local dos dados do app, como cadastro, remédios, pressão e histórico.

### 5. Ajuste de App.jsx

Atualizei `src/App.jsx` para importar e renderizar apenas a página `Home`:

- removi o conteúdo padrão do Vite
- deixei um container simples que carrega o componente `Home`
- mantive o app preparado para receber roteamento e outras páginas depois

### 6. Limpeza do CSS padrão

Substituí o CSS padrão gerado pelo Vite em:

- `src/App.css`
- `src/index.css`

Deixei apenas um reset básico e estilos iniciais simples, com foco em:

- layout centralizado
- tipografia básica
- estilos neutros para botão, imagem e inputs

Isso elimina o estilo de exemplo do template e deixa o app pronto para começar a desenvolver a aparência própria.

## Arquivos principais criados e modificados

### `src/pages/Home.jsx`

Componente React que representa a página inicial. Mostra um título e uma breve explicação.

### `src/pages/Cadastro.jsx`

Placeholder para a página de cadastro do idoso.

### `src/pages/Remedios.jsx`

Placeholder para a página de lembretes de remédios.

### `src/pages/Saude.jsx`

Placeholder para a página de monitoramento de saúde.

### `src/pages/Historico.jsx`

Placeholder para a página de histórico de eventos.

### `src/storage/storage.js`

Implementa funções básicas de acesso ao `localStorage` com tratamento de erros.

### `src/App.jsx`

Aponta o app para renderizar a página `Home` sem usar roteamento ainda.

### `src/App.css` e `src/index.css`

Contêm apenas estilos básicos e reset. Isso facilita a personalização futura sem carregar o CSS do template do Vite.

## Validação

Rodei o build do Vite para garantir que o projeto estivesse funcionando:

```bash
npm run build
```

O build foi bem-sucedido, o que confirma que o projeto está configurado corretamente.

## Dependências do projeto

O `package.json` do projeto contém as seguintes dependências principais:

- `react`
- `react-dom`
- `vite`
- `@vitejs/plugin-react`
- ESLint e tipos TypeScript para React

## Próximo passo recomendado

A próxima fase pode ser adicionar roteamento com `react-router-dom` e começar a conectar as páginas com as funções de `storage.js`.

Se quiser, posso também explicar cada arquivo em mais detalhes e como ele será usado no desenvolvimento do app. Boa prática continuar testando cada etapa e escrevendo código pequeno e organizado.