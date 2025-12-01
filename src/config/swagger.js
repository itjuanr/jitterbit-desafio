/**
 * ****************************************************************************
 * JITTERBIT - DESAFIO TÉCNICO
 * * Versão: v1.2 - Revisão e Correções Swagger
 * * Autor: Juan Rodrigues da Silva
 * Arquivo: src/config/swagger.js
 * Descrição: Configuração centralizada da documentação OpenAPI (Swagger 3.0).
 * Inclui autenticação JWT, schemas de entrada/saída e mapeamento completo
 * das rotas públicas e protegidas definidas na API.
 * ****************************************************************************
 */

const swaggerJsDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Pedidos - Jitterbit Desafio',
            version: '1.2.0',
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
            // Segurança (Bearer Token)
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },

            // Modelos de Dados
            schemas: {
                LoginInput: {
                    type: 'object',
                    required: ['username', 'password'],
                    properties: {
                        username: { type: 'string', example: 'admin' },
                        password: { type: 'string', example: '123456' }
                    }
                },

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

        security: [
            {
                bearerAuth: [],
            },
        ],

        // MAPEAMENTO DAS ROTAS
        paths: {
            '/auth/register': {
                post: {
                    summary: 'Registra novo usuário',
                    tags: ['Auth'],
                    security: [],
                    requestBody: {
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/LoginInput' }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Usuário criado com sucesso' },
                        400: { description: 'Usuário já existe' }
                    }
                }
            },

            '/auth/login': {
                post: {
                    summary: 'Faz login e retorna Token JWT',
                    tags: ['Auth'],
                    security: [], 
                    requestBody: {
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/LoginInput' }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Login realizado (Token gerado)' },
                        400: { description: 'Credenciais inválidas' }
                    }
                }
            },

            // --- ROTAS PROTEGIDAS (PEDIDOS) ---
            '/order': {
                post: {
                    summary: 'Cria um novo pedido',
                    description: 'Transforma dados PT-BR → EN e salva no banco.',
                    tags: ['Orders'],
                    requestBody: {
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/PedidoInput' }
                            }
                        }
                    },
                    responses: {
                        201: {
                            description: 'Criado com sucesso',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/PedidoOutput' }
                                }
                            }
                        },
                        401: { description: 'Token inválido ou ausente' },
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
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'array',
                                        items: { $ref: '#/components/schemas/PedidoOutput' }
                                    }
                                }
                            }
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
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' },
                            description: 'ID do pedido'
                        }
                    ],
                    responses: {
                        200: {
                            description: 'Pedido encontrado',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/PedidoOutput' }
                                }
                            }
                        },
                        404: { description: 'Pedido não encontrado' },
                        401: { description: 'Não autorizado' }
                    }
                },

                put: {
                    summary: 'Atualiza pedido por ID',
                    tags: ['Orders'],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    requestBody: {
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/PedidoInput' }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Atualizado com sucesso' },
                        401: { description: 'Não autorizado' }
                    }
                },

                delete: {
                    summary: 'Deleta pedido por ID',
                    tags: ['Orders'],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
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
