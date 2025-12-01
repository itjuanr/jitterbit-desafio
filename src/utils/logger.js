/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/utils/logger.js
 * Descrição: Utilitário para padronização de logs no console.
 * Implementa códigos de cores ANSI (Cyan, Red, Green) e timestamps
 * para facilitar a leitura, monitoramento e depuração (Observabilidade).
 * ****************************************************************************
 */

const logger = {
    /**
     * Log de Informação Geral (Cor: Ciano)
     * Usado para rastrear o fluxo normal da aplicação (ex: entrada em rotas).
     */
    info: (message) => {
        const timestamp = new Date().toLocaleTimeString();
        // \x1b[36m = Código ANSI para Ciano | \x1b[0m = Resetar cor
        console.log(`\x1b[36m[Jitterbit] [INFO] ${timestamp}:\x1b[0m ${message}`);
    },

    /**
     * Log de Erro (Cor: Vermelha)
     * Usado principalmente em blocos try/catch para destacar falhas e exceções.
     * Aceita um segundo parâmetro opcional para detalhar o erro técnico.
     */
    error: (message, error = '') => {
        const timestamp = new Date().toLocaleTimeString();
        // \x1b[31m = Código ANSI para Vermelho
        console.error(`\x1b[31m[Jitterbit] [ERROR] ${timestamp}:\x1b[0m ${message}`, error);
    },

    /**
     * Log de Sucesso (Cor: Verde)
     * Usado para confirmar operações críticas bem-sucedidas 
     * (ex: conexão com o banco, pedido criado).
     */
    success: (message) => {
        const timestamp = new Date().toLocaleTimeString();
        // \x1b[32m = Código ANSI para Verde
        console.log(`\x1b[32m[Jitterbit] [SUCCESS] ${timestamp}:\x1b[0m ${message}`);
    }
};

module.exports = logger;