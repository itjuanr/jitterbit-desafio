/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.1 - Com Autenticação JWT
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/config/swagger.js
 * Descrição: Configuração centralizada da documentação OpenAPI (Swagger 3.0).
 * Inclui configurações de segurança (Bearer Token) e definição de rotas
 * públicas vs protegidas.
 * ****************************************************************************
 */

const swaggerJsDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Pedidos - Jitterbit Desafio',
            version: '1.1.0',
            description: 'API para gerenciamento de pedidos com Autenticação JWT e transformação de dados.',
            contact: {
                name: 'Juan Rodrigues da Silva',
            }
        },
        servers: [
            { 
                url: 'http://localhost:3000',
                description: 'Servidor Local'
            }
        ],
        components: {
            // ----------------------------------------------------------------
            // CONFIGURAÇÃO DE SEGURANÇA (O Cadeado)
            // ----------------------------------------------------------------
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            // ----------------------------------------------------------------
            // SCHEMAS (Modelos de Dados)
            // ----------------------------------------------------------------
            schemas: {
                // Modelo para Login e Registro
                LoginInput: {
                    type: 'object',
                    required: ['username', 'password'],
                    properties: {
                        username: { type: 'string', example: 'admin' },
                        password: { type: 'string', example: '123456' }
                    }
                },
                // Modelo de Entrada de Pedido (PT-BR)
                PedidoInput: {
                    type: 'object',
                    required: ['numeroPedido', 'valorTotal', 'dataCriacao', 'items'],
                    properties: {
                        numeroPedido: { type: 'string', example: 'v10089016vdb' },
                        valorTotal: { type: 'number', example: 10000 },
                        dataCriacao: { type: 'string', format: 'date-time', example: '2023-07-19T12:24:11.529Z' },
                        items: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    idItem: { type: 'string', example: '2434' },
                                    quantidadeItem: { type: 'number', example: 1 },
                                    valorItem: { type: 'number', example: 1000 }
                                }
                            }
                        }
                    }
                },
                // Modelo de Saída de Pedido (EN)
                PedidoOutput: {
                    type: 'object',
                    properties: {
                        orderId: { type: 'string' },
                        value: { type: 'number' },
                        creationDate: { type: 'string', format: 'date-time' },
                        items: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    productId: { type: 'number' },
                                    quantity: { type: 'number' },
                                    price: { type: 'number' }
                                }
                            }
                        }
                    }
                }
            }
        },
        // ----------------------------------------------------------------
        // SEGURANÇA GLOBAL
        // Aplica o cadeado em TODAS as rotas por padrão
        // (As rotas públicas devem sobrescrever isso com security: [])
        // ----------------------------------------------------------------
        security: [
            {
                bearerAuth: [],
            },
        ],
        // ----------------------------------------------------------------
        // ROTAS DA API
        // ----------------------------------------------------------------
        paths: {
            // === ROTAS DE AUTENTICAÇÃO (PÚBLICAS) ===
            '/auth/register': {
                post: {
                    summary: 'Registra novo usuário',
                    tags: ['Auth'],
                    security: [],
                    requestBody: {
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginInput' } } }
                    },
                    responses: {
                        201: { description: 'Usuário criado com sucesso' },
                        400: { description: 'Erro: Usuário já existe' }
                    }
                }
            },
            '/auth/login': {
                post: {
                    summary: 'Faz login e retorna Token JWT',
                    tags: ['Auth'],
                    security: [], 
                    requestBody: {
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginInput' } } }
                    },
                    responses: {
                        200: { description: 'Login realizado (Token gerado)' },
                        400: { description: 'Erro: Credenciais inválidas' }
                    }
                }
            },

            // === ROTAS DE PEDIDOS (PROTEGIDAS) ===
            '/order': {
                post: {
                    summary: 'Cria um novo pedido',
                    description: 'Requer Token JWT. Transforma dados PT-BR -> EN.',
                    tags: ['Orders'],
                    requestBody: {
                        content: { 'application/json': { schema: { $ref: '#/components/schemas/PedidoInput' } } }
                    },
                    responses: {
                        201: { 
                            description: 'Criado com sucesso',
                            content: { 'application/json': { schema: { $ref: '#/components/schemas/PedidoOutput' } } }
                        },
                        401: { description: 'Não autorizado (Token inválido ou ausente)' },
                        409: { description: 'Pedido duplicado' }
                    }
                }
            },
            '/order/list': {
                get: {
                    summary: 'Lista todos os pedidos',
                    tags: ['Orders'],
                    responses: {
                        200: {
                            description: 'Lista retornada',
                            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/PedidoOutput' } } } }
                        },
                        401: { description: 'Não autorizado' }
                    }
                }
            },
            '/order/{id}': {
                get: {
                    summary: 'Busca pedido por ID',
                    tags: ['Orders'],
                    parameters: [
                        { in: 'path', name: 'id', schema: { type: 'string' }, required: true, description: 'ID do pedido' }
                    ],
                    responses: {
                        200: { description: 'Pedido encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/PedidoOutput' } } } },
                        404: { description: 'Não encontrado' },
                        401: { description: 'Não autorizado' }
                    }
                },
                put: {
                    summary: 'Atualiza pedido',
                    tags: ['Orders'],
                    parameters: [{ in: 'path', name: 'id', schema: { type: 'string' }, required: true }],
                    requestBody: { content: { 'application/json': { schema: { $ref: '#/components/schemas/PedidoInput' } } } },
                    responses: { 
                        200: { description: 'Atualizado com sucesso' },
                        401: { description: 'Não autorizado' }
                    }
                },
                delete: {
                    summary: 'Deleta pedido',
                    tags: ['Orders'],
                    parameters: [{ in: 'path', name: 'id', schema: { type: 'string' }, required: true }],
                    responses: { 
                        200: { description: 'Deletado com sucesso' },
                        401: { description: 'Não autorizado' }
                    }
                }
            }
        }
    },
    apis: [], 
};

const specs = swaggerJsDoc(options);
module.exports = specs;