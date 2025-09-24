const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
require('dotenv').config();

const read = async (req, res) => {
    try {
        let comentarios;
        if (req.params.id !== undefined) {
            comentarios = await prisma.comentario.findMany({
                where: {
                    equipamento: parseInt(req.params.id)
                },
                orderBy: {
                    data: 'desc'
                },
                take: 50 
            });
            if (comentarios.length === 0) {
                return res.status(404).json({ error: 'Nenhum comentário encontrado para este equipamento' });
            }
        } else {
            comentarios = await prisma.comentario.findMany({
                orderBy: {
                    data: 'desc'
                },
                take: 50 
            });
        }
        return res.json(comentarios);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar comentários', details: error.message });
    }
};

const create = async (req, res) => {
    try {
    
        const { comentario, equipamento, perfil } = req.body;
        if (!comentario || !equipamento || !perfil) {
            return res.status(400).json({ error: 'Comentário, Equipamento e Perfil são obrigatórios' });
        }

        const coment = await prisma.comentario.create({
            data: {
                comentario,
                equipamento: Number(equipamento),
                perfil: Number(perfil),
                data: new Date() 
            }
        });

        return res.status(201).json(coment);
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao criar comentário', details: error.message });
    }
};

module.exports = {
    read,
    create
};
