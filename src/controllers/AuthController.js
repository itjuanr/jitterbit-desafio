/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/controllers/AuthController.js
 * Descrição: Responsável pelo registro e login de usuários.
 * Utiliza JWT para gerar tokens de acesso e bcrypt para hash de senhas.
 * ****************************************************************************
 */

const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const logger = require('../utils/logger');

module.exports = {
    /**
     * Registra um novo usuário no sistema.
     */
    async register(req, res) {
        try {
            const { username, password } = req.body;
            
            // Verifica se usuário já existe
            if (await User.findOne({ username })) {
                return res.status(400).json({ error: 'Usuário já existe' });
            }

            // Criptografa a senha antes de salvar
            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                username,
                password: hashedPassword
            });

            // Não retornamos a senha no response por segurança
            user.password = undefined;

            logger.success(`Novo usuário registrado: ${username}`);
            return res.status(201).json(user);

        } catch (error) {
            logger.error('Erro no registro', error.message);
            return res.status(400).json({ error: 'Falha no registro' });
        }
    },

    /**
     * Realiza login e retorna o Token JWT.
     */
    async login(req, res) {
        try {
            const { username, password } = req.body;

            // Busca usuário (incluindo a senha para conferência)
            const user = await User.findOne({ username });

            if (!user) {
                return res.status(400).json({ error: 'Usuário não encontrado' });
            }

            // Compara a senha enviada com o Hash do banco
            if (!await bcrypt.compare(password, user.password)) {
                return res.status(400).json({ error: 'Senha inválida' });
            }

            // Gera o Token JWT válido por 1 dia
            const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
                expiresIn: 86400 // 24 horas
            });

            logger.success(`Login realizado: ${username}`);
            return res.json({ token });

        } catch (error) {
            logger.error('Erro no login', error.message);
            return res.status(500).json({ error: 'Erro interno no login' });
        }
    }
};