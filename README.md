<h1 align="center">ReactJS Fundamentos</h1>

<p align="center">
  <img alt="cover" src=".github/cover.png" width="100%" />
</p>

> Repositório de estudos práticos com 14 exemplos isolados cobrindo os principais fundamentos do React e integração com API via fetch.

<p align="center">
  <img alt="preview" src=".github/preview.gif" width="100%" />
</p>

## 🚀 Funcionalidades

- 📚 **14 Exemplos Práticos:** Arquivos HTML dedicados a conceitos específicos do React, centralizados e acessíveis por meio de links no `index.html`.
- 🌐 **Consumo de API com `fetch`:** Pasta `api` com projeto Node.js para demonstrar requisições HTTP, estados de carregamento e integração de dados no React.
- 🧩 **Base Conceitual Progressiva:** Evolução gradual dos fundamentos até a integração com dados externos.


## 🛠️ Tecnologias e Ferramentas

- [React](https://react.dev) - Biblioteca para construção de interfaces
- [Vite](https://vite.dev) - Empacotador e servidor de desenvolvimento utilizado no projeto da pasta `api`
- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript) - Linguagem base para lógica e manipulação de dados
- [HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML) - Estrutura dos exemplos práticos
  
## 🚀 Como Executar o Projeto

### Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
* [Node.js](https://nodejs.org/)
* [PNPM](https://pnpm.io/) (ou seu gerenciador de pacotes preferido)
* Um navegador web moderno ou extensão de servidor local (como Live Preview)

### Passo a Passo

1. **Clone o repositório:**
  ```bash
   git clone https://github.com/BrunoBecoski/reactjs-fundamentos
   cd reactjs-fundamentos
  ```

2. **Para explorar os 14 conceitos:**

  Abra o arquivo `index.html` por meio de um servidor local (como o Live Preview) para navegar pelos links de cada exemplo.

3.  **Para executar o projeto de consumo de API (separado):**
 ```bash
  cd api
  pnpm install
  pnpm dev
  ```
Acesse `http://localhost:5173` (ou a porta indicada no terminal) no seu navegador para visualizar os exemplos de fetch.
