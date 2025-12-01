# 🚀 API de Pedidos - Jitterbit Desafio

API RESTful desenvolvida como parte do desafio técnico da Jitterbit. O sistema gerencia pedidos, realiza a transformação de dados de um formato legado (PT-BR) para o padrão de banco de dados (EN) e implementa autenticação segura via JWT.

## 📋 Funcionalidades

- **CRUD Completo de Pedidos:** Criação, Leitura, Atualização e Exclusão.
- **Transformação de Dados (ETL):** Mapeamento automático de campos de entrada (ex: `numeroPedido` -> `orderId`).
- **Autenticação e Segurança:** Proteção de rotas utilizando **JWT (JSON Web Token)**.
- **Documentação Interativa:** Swagger UI configurado e documentado.
- **Logs e Monitoramento:** Sistema de logs personalizados para rastreabilidade.
- **Banco de Dados na Nuvem:** Integração com MongoDB Atlas.

## 🛠️ Tecnologias Utilizadas

- **Node.js** & **Express**
- **MongoDB** & **Mongoose**
- **JWT (JsonWebToken)** & **BcryptJS**
- **Swagger UI** (Documentação)
- **Dotenv** (Variáveis de Ambiente)

---

## 🚀 Como Rodar o Projeto

### 1. Pré-requisitos
Certifique-se de ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (v14 ou superior)
- Git

### 2. Instalação
Clone o repositório e instale as dependências:

```bash
# Clone este repositório
git clone [https://github.com/SEU_USUARIO/jitterbit-desafio.git](https://github.com/SEU_USUARIO/jitterbit-desafio.git)

# Entre na pasta
cd jitterbit-desafio

# Instale as dependências
npm install
3. Configuração (.env)Crie um arquivo .env na raiz do projeto e configure as variáveis:Snippet de códigoPORT=3000
MONGO_URI=Sua_String_De_Conexao_MongoDB_Atlas
JWT_SECRET=SuaChaveSecretaSuperSegura
4. ExecutandoPara rodar em ambiente de desenvolvimento (com reinício automático):Bashnpm run dev
O servidor iniciará em http://localhost:3000.📚 Documentação (Swagger)A documentação completa das rotas está disponível em:👉 http://localhost:3000/api-docs🔐 Como Testar a Autenticação (Passo a Passo)Como a API é protegida, siga este fluxo no Swagger:Registrar Usuário: Vá em POST /auth/register e crie um usuário.Login: Vá em POST /auth/login, insira as credenciais e execute.Copiar Token: Copie o token gerado na resposta (sem as aspas).Autorizar:Clique no botão Authorize 🔓 no topo da página.Cole o token no campo de texto.Clique em Authorize e depois Close.Usar a API: Agora você pode usar as rotas protegidas (ex: POST /order).📂 Estrutura do ProjetoO projeto segue a arquitetura MVC (Model-View-Controller) adaptada para API:src/
├── config/         # Configuração de Banco (db.js) e Swagger
├── controllers/    # Lógica de Negócio e Transformação de Dados
├── middlewares/    # Interceptadores (Auth, Logs)
├── models/         # Schemas do MongoDB (User, Order)
├── utils/          # Utilitários (Logger personalizado)
├── routes.js       # Definição das Rotas
└── server.js       # Ponto de entrada da aplicação
📝 Transformação de Dados (Mapping)A API recebe o JSON no formato Legado (Input) e salva no formato Padrão (Output):Input (PT-BR)Output (EN - Database)numeroPedidoorderIdvalorTotalvaluedataCriacaocreationDateitems[].idItemitems[].productIditems[].quantidadeItemitems[].quantityitems[].valorItemitems[].price👨‍💻 AutorJuan Rodrigues da SilvaDesafio Técnico Jitterbit - v1.1
### O que fazer agora (Finalizando):

1.  Crie o arquivo, cole o texto e salve.
2.  No terminal:
    ```bash
    git add .
    git commit -m "docs: adiciona README profissional e finaliza v1.1"
    git push origin main
    ```