/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * Autor: Juan Rodrigues da Silva
 * Arquivo: src/config/db.js
 * Descrição: Gerencia a conexão com o banco de dados MongoDB via Mongoose.
 * Verifica variáveis de ambiente e trata erros de conexão.
 * ****************************************************************************
 */

const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
    try {
        // Validação de segurança: Garante que a string de conexão existe
        if (!process.env.MONGO_URI) {
            throw new Error('A variável de ambiente MONGO_URI não foi definida no .env');
        }

        // Tenta estabelecer conexão com o Atlas ou Local
        await mongoose.connect(process.env.MONGO_URI);
        
        logger.success('MongoDB conectado com sucesso!');
    } catch (error) {
        // Log de erro detalhado e encerramento da aplicação em caso de falha crítica
        logger.error('Falha na conexão com o MongoDB', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;