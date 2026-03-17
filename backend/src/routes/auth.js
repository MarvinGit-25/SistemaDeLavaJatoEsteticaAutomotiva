const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const router = express.Router();

// Cadastro
router.post('/register', async (req, res) => {
    const { nome, email, telefone, senha } = req.body;

    if (!nome || !email || !senha)
        return res.status(400).json({ erro: 'Nome, email e senha são obrigatórios' });

    // Validação simples de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ erro: 'Formato de email inválido' });
    }

    if (senha.length < 6) {
        return res.status(400).json({ erro: 'A senha deve ter pelo menos 6 caracteres' });
    }

    try {
        const hash = await bcrypt.hash(senha, 10);
        const result = await pool.query(
            'INSERT INTO clientes (nome, email, telefone, senha) VALUES ($1,$2,$3,$4) RETURNING id, nome, email, role',
            [nome, email, telefone, hash]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        if (err.code === '23505') return res.status(409).json({ erro: 'Email já cadastrado' });
        res.status(500).json({ erro: 'Erro no servidor' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, senha } = req.body;
    if (!email || !senha)
        return res.status(400).json({ erro: 'Email e senha são obrigatórios' });

    try {
        const result = await pool.query('SELECT * FROM clientes WHERE email = $1', [email]);
        const cliente = result.rows[0];
        if (!cliente) return res.status(401).json({ erro: 'Credenciais inválidas' });

        const valido = await bcrypt.compare(senha, cliente.senha);
        if (!valido) return res.status(401).json({ erro: 'Credenciais inválidas' });

        const token = jwt.sign(
            { id: cliente.id, nome: cliente.nome, email: cliente.email, role: cliente.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        res.json({ token, usuario: { id: cliente.id, nome: cliente.nome, email: cliente.email, role: cliente.role } });
    } catch {
        res.status(500).json({ erro: 'Erro no servidor' });
    }
});

// Recuperação de Senha
router.post('/reset-password', async (req, res) => {
    const { telefone, novaSenha } = req.body;

    if (!telefone || !novaSenha) {
        return res.status(400).json({ erro: 'Telefone e nova senha são obrigatórios' });
    }

    if (novaSenha.length < 6) {
        return res.status(400).json({ erro: 'A senha deve ter pelo menos 6 caracteres' });
    }

    try {
        const result = await pool.query('SELECT id FROM clientes WHERE telefone = $1', [telefone]);
        if (result.rows.length === 0) {
            return res.status(404).json({ erro: 'Nenhum usuário encontrado com este telefone' });
        }

        const hash = await bcrypt.hash(novaSenha, 10);
        await pool.query('UPDATE clientes SET senha = $1 WHERE telefone = $2', [hash, telefone]);

        res.json({ mensagem: 'Senha atualizada com sucesso' });
    } catch (err) {
        res.status(500).json({ erro: 'Erro no servidor' });
    }
});

module.exports = router;
