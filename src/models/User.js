/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/models/User.js
 * Descrição: Schema do Mongoose para usuários do sistema.
 * Armazena credenciais para autenticação (Login/Senha).
 * ****************************************************************************
 */

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    }
});

module.exports = mongoose.model('User', UserSchema);