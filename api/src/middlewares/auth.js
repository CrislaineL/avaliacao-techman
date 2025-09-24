const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Autenticação apenas com base na senha
const authenticate = async (req, res, next) => {
    const { senha } = req.body;

    const usuario = await prisma.usuario.findFirst({
        where: { senha },
        select: { id: true, perfil: true }
    });

    if (!usuario) {
        return res.status(401).json({ error: 'Senha incorreta' });
    }

    req.usuario = usuario; // Anexando as informações do usuário na requisição

    if (usuario.perfil === 1) {
        req.isAdmin = true;
    } else {
        req.isAdmin = false;
    }

    next();
};

// Middleware para verificar se o usuário é admin
const isAdmin = (req, res, next) => {
    if (!req.isAdmin) {
        return res.status(403).json({ error: 'Acesso negado. Apenas administradores podem realizar essa ação.' });
    }
    next();
};

module.exports = { authenticate, isAdmin };
