/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/models/Order.js
 * Descrição: Schema do Mongoose que define a estrutura dos dados no MongoDB.
 * Define os tipos de dados e obrigatoriedade dos campos, seguindo o padrão 
 * de nomenclatura em Inglês (CamelCase) solicitado no desafio.
 * ****************************************************************************
 */

const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    // ------------------------------------------------------------------------
    // DEFINIÇÃO DOS CAMPOS
    // ------------------------------------------------------------------------

    // Identificador único do pedido (String personalizada, ex: v10089016vdb)
    // 'unique: true' garante que não haverá pedidos duplicados no banco
    orderId: { 
        type: String, 
        required: true, 
        unique: true 
    },

    // Valor total do pedido
    value: { 
        type: Number, 
        required: true 
    },

    // Data de criação original do pedido (ISO Date)
    creationDate: { 
        type: Date, 
        required: true 
    },

    // Array de sub-documentos representando os itens do pedido
    items: [{
        productId: { type: Number, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
    }]
});

// Exporta o modelo 'Order' para ser utilizado nos Controllers
module.exports = mongoose.model('Order', OrderSchema);