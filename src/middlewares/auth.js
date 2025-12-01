/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/middlewares/auth.js
 * Descrição: Middleware de segurança.
 * Intercepta as requisições e verifica se existe um Header 'Authorization'
 * com um Token JWT válido.
 * ****************************************************************************
 */

const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: 'Token não fornecido' });
    }

    // O formato esperado é "Bearer <token>"
    const parts = authHeader.split(' ');

    if (!parts.length === 2) {
        return res.status(401).json({ error: 'Erro no Token' });
    }

    const [scheme, token] = parts;

    if (!/^Bearer$/i.test(scheme)) {
        return res.status(401).json({ error: 'Token malformatado' });
    }

    // Verifica a validade do token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Token inválido' });

        req.userId = decoded.id;
        return next();
    });
};