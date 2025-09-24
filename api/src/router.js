const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const csv = require("csv-parser");
const { authenticate, isAdmin } = require("./middlewares/auth");  // Importa os middlewares

// Funções para carregar dados CSV
function carregarUsuarios() {
    return new Promise((resolve, reject) => {
        const usuarios = [];
        const filePath = path.join(__dirname, '..', 'dados', 'usuarios.csv');
        fs.createReadStream(filePath, { encoding: "utf-8" })
            .pipe(csv({ separator: ";" }))
            .on("data", (row) => {
                usuarios.push({ id: row.id, senha: row.senha, perfil: row.perfil });
            })
            .on("end", () => resolve(usuarios))
            .on("error", (err) => reject(err));
    });
}

function carregarComentarios() {
    return new Promise((resolve, reject) => {
        const comentarios = [];
        const filePath = path.join(__dirname, '..', 'dados', 'comentarios.csv');
        fs.createReadStream(filePath, { encoding: "utf-8" })
            .pipe(csv({ separator: ";" }))
            .on("data", (row) => {
                comentarios.push({
                    id: row.id,
                    comentario: row.comentario,
                    usuario_id: row.usuario_id,
                    equipamento_id: row.equipamento_id,
                    perfil: row.perfil
                });
            })
            .on("end", () => resolve(comentarios))
            .on("error", (err) => reject(err));
    });
}
// Rota de login (POST)
router.post("/login", async (req, res) => {
    const { senha } = req.body;
    if (!senha) return res.status(400).json({ message: "Senha obrigatória" });

    try {
        const usuarios = await carregarUsuarios();
        const usuario = usuarios.find(u => u.senha === senha);
        if (!usuario) return res.status(401).json({ message: "Senha incorreta" });

        res.json({ message: "Login bem-sucedido", id: usuario.id, perfil: usuario.perfil });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro interno do servidor" });
    }
});


// 🔹 Rotas de usuários (protegidas por autenticação)
router.get("/usuarios", authenticate, async (req, res) => {
    try {
        const usuarios = await carregarUsuarios();
        res.json(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao carregar usuários" });
    }
});

router.get("/usuarios/:id", authenticate, async (req, res) => {
    try {
        const usuarios = await carregarUsuarios();
        const usuario = usuarios.find(u => u.id === req.params.id);
        if (!usuario) return res.status(404).json({ message: "Usuário não encontrado" });

        res.json(usuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao carregar usuário" });
    }
});

// 🔹 Rotas de equipamentos (protegidas)
router.get("/equipamentos", authenticate, async (req, res) => {
    res.json([
        { id: 1, nome: "Equipamento A", descricao: "Descrição do Equipamento", status: "ativo" },
        { id: 2, nome: "Equipamento B", descricao: "Descrição do Equipamento B", status: "inativo" }
    ]);
});

router.post("/equipamentos", authenticate, isAdmin, (req, res) => {
    const { nome, descricao, status } = req.body;
    if (!nome || !descricao || !status) return res.status(400).json({ message: "Campos obrigatórios: nome, descricao, status" });

    const novoEquipamento = { id: Date.now(), nome, descricao, status };
    res.status(201).json({ message: "Equipamento criado com sucesso.", equipamento: novoEquipamento });
});

router.delete("/equipamentos/:id", authenticate, isAdmin, (req, res) => {
    const { id } = req.params;
    res.json({ message: `Equipamento com id ${id} foi deletado com sucesso` });
});

// 🔹 Rotas de comentários (protegidas)
router.get("/comentarios", authenticate, async (req, res) => {
    try {
        const comentarios = await carregarComentarios();
        res.json(comentarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao carregar comentários" });
    }
});

router.post("/comentarios", authenticate, (req, res) => {
    const { comentario, usuario_id, equipamento_id, perfil } = req.body;
    if (!comentario || !usuario_id || !equipamento_id || !perfil)
        return res.status(400).json({ message: "Campos obrigatórios: comentario, usuario_id, equipamento_id, perfil" });

    const novoComentario = { id: Date.now(), comentario, usuario_id, equipamento_id, perfil };
    res.status(201).json({ message: "Comentário criado com sucesso.", comentario: novoComentario });
});

module.exports = router;
