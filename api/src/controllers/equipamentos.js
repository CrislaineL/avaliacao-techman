const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
require('dotenv').config();

const read = async (req, res) => {
    try {
        if (req.params.id !== undefined) {
            const equipamento = await prisma.equipamento.findUnique({
                where: {
                    id: parseInt(req.params.id)
                }
            });

            if (!equipamento) {
                return res.status(404).json({ error: 'Equipamento não encontrado' });
            }

            return res.json(equipamento);
        } else {
            const equipamentos = await prisma.equipamento.findMany({
                where: {
                    ativo: 1
                }
            });

            return res.json(equipamentos);
        }
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar equipamentos', details: error.message });
    }
};
const del = async (req, res) => {
    try {
        const usuario = req.user; 

        if (usuario.perfil !== 'admin') {
            return res.status(403).json({ error: 'Acesso negado. Somente administradores podem excluir equipamentos.' });
        }

        const equipamentoExistente = await prisma.equipamento.findUnique({
            where: { id: parseInt(req.params.id) }
        });

        if (!equipamentoExistente) {
            return res.status(404).json({ error: 'Equipamento não encontrado' });
        }

        const equipamento = await prisma.equipamento.update({
            where: { id: parseInt(req.params.id) },
            data: { ativo: 0 }
        });

        return res.json({
            message: 'Equipamento desativado com sucesso',
            equipamento
        });
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao desativar equipamento', details: error.message });
    }
};

const create = async (req, res) => {
    try {
        const usuario = req.user; 

        if (usuario.perfil !== 'admin') {
            return res.status(403).json({ error: 'Acesso negado. Somente administradores podem criar equipamentos.' });
        }

        const { equipamento, imagem, descricao, ativo } = req.body;

        if (!equipamento || !imagem || !descricao) {
            return res.status(400).json({ error: 'Nome, Imagem e Descrição do equipamento são obrigatórios.' });
        }

        const novoEquipamento = await prisma.equipamento.create({
            data: {
                equipamento,
                imagem,
                descricao,
                ativo: ativo !== undefined ? ativo : 1,
                data: new Date()
            }
        });

        return res.status(201).json({
            message: 'Equipamento criado com sucesso',
            novoEquipamento
        });
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao criar equipamento', details: error.message });
    }
};


module.exports = {
    read,
    del,
    create
};
