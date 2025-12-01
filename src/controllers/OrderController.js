/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.2 - Melhorias de Validação e Robustez
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/controllers/OrderController.js
 * Descrição: Controlador responsável pela regra de negócio dos Pedidos.
 * Inclui validações de entrada, tratamento de datas, prevenção de erros
 * comuns e padronização das respostas.
 * ****************************************************************************
 */

const Order = require('../models/Order');
const logger = require('../utils/logger');

module.exports = {

    /**
     * ************************************************************************
     * MÉTODO: CREATE (POST)
     * Descrição: Recebe o JSON legado em PT-BR, transforma para o formato EN
     * e salva no banco após validações.
     * ************************************************************************
     */
    async create(req, res) {
        try {
            const entrada = req.body;

            // ------------------------------  
            // VALIDAÇÕES DE ENTRADA
            // ------------------------------
            if (!entrada || !entrada.numeroPedido || !entrada.items) {
                return res.status(400).json({ 
                    error: 'JSON de entrada inválido. Campos obrigatórios ausentes.' 
                });
            }

            if (!Array.isArray(entrada.items)) {
                return res.status(400).json({ 
                    error: 'O campo items deve ser uma lista.' 
                });
            }

            logger.info(`Recebendo pedido número: ${entrada.numeroPedido}`);

            // ------------------------------  
            // VALIDAÇÃO DE DATA
            // ------------------------------
            const dataCriacao = new Date(entrada.dataCriacao);
            if (isNaN(dataCriacao.getTime())) {
                return res.status(400).json({ error: 'Data de criação inválida.' });
            }

            // ------------------------------  
            // MAPEAMENTO (PT → EN)
            // ------------------------------
            const novoPedidoData = {
                orderId: entrada.numeroPedido,
                value: entrada.valorTotal,
                creationDate: dataCriacao,
                items: entrada.items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: item.quantidadeItem,
                    price: item.valorItem
                }))
            };

            // ------------------------------  
            // CHECAGEM DE DUPLICIDADE
            // ------------------------------
            const existe = await Order.findOne({ orderId: novoPedidoData.orderId });
            if (existe) {
                logger.error(`Duplicidade detectada: ${novoPedidoData.orderId}`);
                return res.status(409).json({ 
                    error: 'Pedido já existe',
                    orderId: novoPedidoData.orderId
                });
            }

            // Salva no banco
            const pedido = await Order.create(novoPedidoData);

            logger.success(`Pedido ${pedido.orderId} salvo com sucesso.`);
            return res.status(201).json(pedido);

        } catch (error) {
            logger.error('Erro ao criar pedido', error.message);
            return res.status(500).json({ error: 'Erro ao criar pedido', details: error.message });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: GET BY ID (GET)
     * ************************************************************************
     */
    async getById(req, res) {
        try {
            const { id } = req.params;
            logger.info(`Buscando pedido: ${id}`);

            const pedido = await Order.findOne({ orderId: id });

            if (!pedido) {
                logger.error(`Pedido não encontrado: ${id}`);
                return res.status(404).json({ error: 'Pedido não encontrado' });
            }

            return res.json(pedido);

        } catch (error) {
            logger.error(`Erro ao buscar pedido ${req.params.id}`, error.message);
            return res.status(500).json({ error: 'Erro interno' });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: LIST (GET)
     * ************************************************************************
     */
    async list(req, res) {
        try {
            logger.info('Listando todos os pedidos');

            const pedidos = await Order.find().sort({ creationDate: -1 });

            return res.json(pedidos);

        } catch (error) {
            logger.error('Erro ao listar pedidos', error.message);
            return res.status(500).json({ error: 'Erro ao listar' });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: DELETE (DELETE)
     * ************************************************************************
     */
    async delete(req, res) {
        try {
            const { id } = req.params;
            logger.info(`Tentando deletar pedido: ${id}`);

            const deletado = await Order.findOneAndDelete({ orderId: id });

            if (!deletado) {
                logger.error(`Tentativa de exclusão falhou. Pedido não encontrado: ${id}`);
                return res.status(404).json({ error: 'Pedido não encontrado' });
            }

            logger.success(`Pedido ${id} deletado com sucesso.`);
            return res.json({ message: 'Pedido deletado com sucesso' });

        } catch (error) {
            logger.error('Erro ao deletar', error.message);
            return res.status(500).json({ error: 'Erro interno' });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: UPDATE (PUT)
     * ************************************************************************
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const entrada = req.body;

            logger.info(`Atualizando pedido: ${id}`);

            if (!entrada || Object.keys(entrada).length === 0) {
                return res.status(400).json({ error: 'Nenhum dado enviado para atualização.' });
            }

            const updateData = {};

            // Atualiza valor total
            if (entrada.valorTotal !== undefined) {
                updateData.value = entrada.valorTotal;
            }

            // Atualiza data de criação (opcional)
            if (entrada.dataCriacao) {
                const dataCriacao = new Date(entrada.dataCriacao);
                if (isNaN(dataCriacao.getTime())) {
                    return res.status(400).json({ error: 'Data de criação inválida.' });
                }
                updateData.creationDate = dataCriacao;
            }

            // Atualiza itens, caso enviados
            if (entrada.items) {
                if (!Array.isArray(entrada.items)) {
                    return res.status(400).json({ error: 'items deve ser uma lista.' });
                }

                updateData.items = entrada.items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: item.quantidadeItem,
                    price: item.valorItem
                }));
            }

            // Executa atualização
            const atualizado = await Order.findOneAndUpdate(
                { orderId: id },
                updateData,
                { new: true }
            );

            if (!atualizado) {
                return res.status(404).json({ error: 'Pedido não encontrado' });
            }

            logger.success(`Pedido ${id} atualizado com sucesso.`);
            return res.json(atualizado);

        } catch (error) {
            logger.error('Erro ao atualizar pedido', error.message);
            return res.status(500).json({ error: 'Erro interno' });
        }
    }
};
