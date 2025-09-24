const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
require('dotenv').config();

const validatePassword = async (password) => {
    const response = await fetch("/api/login", {
        method: "POST",  // Garantir que o método seja POST
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ senha: password })  // Envia a senha no corpo da requisição
    });

    if (response.ok) {
        return await response.json();  // Retorna a resposta caso a requisição tenha sido bem-sucedida
    } else {
        console.error('Erro no login');
        return null;
    }
};

const read = async (req, res) => {
    if (req.params.id !== undefined) {
        const usuario = await prisma.perfil.findUnique({
            where: {
                id: parseInt(req.params.id)
            },
            select: {
                id: true,
                perfil: true,
                usuarios: true
            }
        });
        return res.json(usuario);
    } else {
        const usuarios = await prisma.usuario.findMany();
        return res.json(usuarios);
    }
};
const readPerfis = async (req, res) => {
    const perfis = await prisma.perfil.findMany();
    return res.json(perfis);
};

module.exports = {
    read,
    login,
    readPerfis
};
