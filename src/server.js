/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/server.js
 * Descrição: Arquivo principal de inicialização da API (Entry Point).
 * Configura o servidor Express, conecta ao Banco de Dados, define Middlewares
 * globais, ativa a documentação Swagger e carrega as Rotas da aplicação.
 * ****************************************************************************
 */

require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const routes = require('./routes');
const logger = require('./utils/logger');

// --- Importações do Swagger para Documentação ---
const swaggerUI = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

const app = express();

// ----------------------------------------------------------------------------
// MIDDLEWARES GLOBAIS
// ----------------------------------------------------------------------------

// Middleware de Log: Intercepta todas as requisições para registro no console
app.use((req, res, next) => {
    logger.info(`Rota acionada: [${req.method}] ${req.url}`);
    next();
});

// Middleware de JSON: Permite que a API interprete requisições com corpo JSON
app.use(express.json());

// ----------------------------------------------------------------------------
// INICIALIZAÇÃO DE SERVIÇOS
// ----------------------------------------------------------------------------

// Conecta ao Banco de Dados (MongoDB)
connectDB();

// Configura a rota pública da documentação (Swagger UI)
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpecs));

// Carrega as rotas da aplicação definidas em routes.js
app.use(routes);

// ----------------------------------------------------------------------------
// INICIALIZAÇÃO DO SERVIDOR
// ----------------------------------------------------------------------------

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    logger.success(`Servidor [Jitterbit API] rodando na porta ${PORT}`);
    logger.info(`Swagger disponível em: http://localhost:${PORT}/api-docs`);
});