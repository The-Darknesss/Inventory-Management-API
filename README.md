# Inventory Management API

Este é o repositório do Inventory Management API, uma API desenvolvida com Node.js e Express, projetada para gerenciar catálogos de produtos, situações, categorias, controle de estoque e usuários.

## 🚀 Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)** e **[Express](https://expressjs.com/)**: Construção da API e servidor web.
- **[PostgreSQL](https://www.postgresql.org/)** e **[Sequelize](https://sequelize.org/)**: Banco de dados relacional e ORM (Object-Relational Mapping).
- **[Bcrypt](https://www.npmjs.com/package/bcrypt)**: Hashing seguro de senhas para os usuários.
- **[Dotenv](https://github.com/motdotla/dotenv)**: Gerenciamento de variáveis de ambiente.
- **[CORS](https://www.npmjs.com/package/cors)**: Controle de acesso a recursos na web.

## 📋 Pré-requisitos

Antes de iniciar, você precisará ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (versão 18+ recomendada)
- [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [PostgreSQL](https://www.postgresql.org/download/) instalado e rodando (ou um banco Postgres na nuvem).

## 🛠️ Configuração e Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/inventory-management-api.git
   cd inventory-management-api
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   - Crie um arquivo chamado `.env` na raiz do projeto.
   - Preencha as chaves com suas credenciais do banco de dados de acordo com a configuração em `config/config.js`:
     ```env
     DB_USER=seu_usuario
     DB_PASS=sua_senha
     DB_NAME=nome_do_banco
     DB_HOST=localhost
     DB_DIALECT=postgres
     ```

4. **Execute as Migrations e Seeders:**
   ```bash
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

## ▶️ Executando a Aplicação

Para iniciar o servidor localmente em modo de desenvolvimento:

```bash
npm run dev
```

O servidor será iniciado utilizando o `nodemon` e a API estará disponível para receber as requisições (por padrão, na porta 3000 ou na porta definida na variável de ambiente).

## 📄 Estrutura Principal

- `/controllers` - Controladores responsáveis pela lógica de resposta de cada rota.
- `/routes` - Definição dos endpoints da API.
- `/models` e `/entities` - Modelagem e abstração dos dados da aplicação.
- `/services` - Regras de negócio da aplicação.
- `/migrations` e `/seeders` - Versionamento do banco de dados e alimentação de dados iniciais.
- `/config` - Configurações (ex: banco de dados).

## 📄 Licença

Este projeto está sob a licença ISC.
