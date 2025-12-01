/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.0 - Emissão Inicial
 * Autor: Juan Rodrigues da Silva
 * Arquivo: src/controllers/OrderController.js
 * Descrição: Camada de controle responsável pela regra de negócio.
 * Recebe as requisições, realiza a Transformação de Dados (PT-BR -> EN)
 * e interage com o Modelo (Banco de Dados).
 * ****************************************************************************
 */

const Order = require('../models/Order');
const logger = require('../utils/logger');

module.exports = {

    /**
     * ************************************************************************
     * MÉTODO: CREATE (POST)
     * Descrição: Recebe o JSON no formato legado (Português), faz o DE/PARA
     * dos campos para o formato do banco (Inglês) e salva o pedido.
     * ************************************************************************
     */
    async create(req, res) {
        try {
            const entrada = req.body;
            logger.info(`Recebendo pedido número: ${entrada.numeroPedido}`);

            // ----------------------------------------------------------------
            // DATA MAPPING (Transformação)
            // Converte chaves de entrada (PT-BR) para o Schema (EN)
            // ----------------------------------------------------------------
            const novoPedidoData = {
                orderId: entrada.numeroPedido,
                value: entrada.valorTotal,
                creationDate: new Date(entrada.dataCriacao),
                items: entrada.items.map(item => ({
                    productId: parseInt(item.idItem),
                    quantity: item.quantidadeItem,
                    price: item.valorItem
                }))
            };

            // ----------------------------------------------------------------
            // VALIDAÇÃO DE DUPLICIDADE
            // ----------------------------------------------------------------
            const existe = await Order.findOne({ orderId: novoPedidoData.orderId });
            if (existe) {
                logger.error(`Tentativa de duplicidade no pedido: ${novoPedidoData.orderId}`);
                return res.status(409).json({ error: 'Pedido já existe.' });
            }

            // Salva no banco
            const pedido = await Order.create(novoPedidoData);
            
            logger.success(`Pedido ${pedido.orderId} salvo no banco com sucesso.`);
            return res.status(201).json(pedido);

        } catch (error) {
            logger.error('Erro ao processar criação de pedido', error.message);
            return res.status(400).json({ error: 'Erro ao criar pedido', details: error.message });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: GET BY ID (GET)
     * Descrição: Busca um pedido específico utilizando o campo personalizado
     * 'orderId' (ex: v10089016vdb), e não o _id padrão do Mongo.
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
            logger.error(`Erro na busca do pedido ${req.params.id}`, error.message);
            return res.status(500).json({ error: 'Erro interno' });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: LIST (GET)
     * Descrição: Retorna uma lista com todos os pedidos armazenados no banco.
     * ************************************************************************
     */
    async list(req, res) {
        try {
            logger.info('Listando todos os pedidos');
            const pedidos = await Order.find();
            return res.json(pedidos);
        } catch (error) {
            logger.error('Erro ao listar', error.message);
            return res.status(500).json({ error: 'Erro ao listar' });
        }
    },

    /**
     * ************************************************************************
     * MÉTODO: DELETE (DELETE)
     * Descrição: Remove um pedido do banco de dados baseado no 'orderId'.
     * ************************************************************************
     */
    async delete(req, res) {
        try {
            const { id } = req.params;
            logger.info(`Tentando deletar pedido: ${id}`);
            
            const deletado = await Order.findOneAndDelete({ orderId: id });
            
            if (!deletado) {
                logger.error(`Falha ao deletar. Pedido não existe: ${id}`);
                return res.status(404).json({ error: 'Pedido não encontrado' });
            }

            logger.success(`Pedido ${id} deletado com sucesso.`);
            return res.json({ message: 'Deletado com sucesso' });
        } catch (error) {
            logger.error('Erro ao deletar', error.message);
            return res.status(500).json({ error: 'Erro interno' });
        }
    },
    
    /**
     * ************************************************************************
     * MÉTODO: UPDATE (PUT)
     * Descrição: Atualiza dados de um pedido existente. Atualmente mapeado
     * para atualizar o valor total.
     * ************************************************************************
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const entrada = req.body;
            logger.info(`Atualizando pedido: ${id}`);

            const updateData = {};
            // Mapeamento condicional para atualização
            if (entrada.valorTotal) updateData.value = entrada.valorTotal;

            const atualizado = await Order.findOneAndUpdate({ orderId: id }, updateData, { new: true });
            
            if(!atualizado) return res.status(404).json({ error: 'Pedido não encontrado'});
            
            logger.success(`Pedido ${id} atualizado.`);
            return res.json(atualizado);
        } catch (error) {
            logger.error('Erro ao atualizar', error.message);
            return res.status(500).json({ error: 'Erro interno' });
        }
    }
};