/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.1 - Com Autenticação JWT
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/routes.js
 * Descrição: Roteamento da API. Inclui rotas públicas (Auth) e 
 * rotas protegidas (Orders) que exigem Token JWT.
 * ****************************************************************************
 */

const express = require('express');
const routes = express.Router();

const OrderController = require('./controllers/OrderController');
const AuthController = require('./controllers/AuthController');
const authMiddleware = require('./middlewares/auth');

// ----------------------------------------------------------------------------
// ROTAS PÚBLICAS (AUTENTICAÇÃO)
// ----------------------------------------------------------------------------
routes.post('/auth/register', AuthController.register);
routes.post('/auth/login', AuthController.login);

// ----------------------------------------------------------------------------
// MIDDLEWARE DE PROTEÇÃO
// Tudo que estiver abaixo desta linha exige Token JWT
// ----------------------------------------------------------------------------
routes.use(authMiddleware);

// ----------------------------------------------------------------------------
// ROTAS PROTEGIDAS (PEDIDOS)
// ----------------------------------------------------------------------------
routes.post('/order', OrderController.create);
routes.get('/order/list', OrderController.list);
routes.get('/order/:id', OrderController.getById);
routes.put('/order/:id', OrderController.update);
routes.delete('/order/:id', OrderController.delete);

module.exports = routes;