const express = require('express');
const pool = require('../db');
const router = express.Router();

// Listar todos os serviços
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM servicos ORDER BY preco');
        res.json(result.rows);
    } catch {
        res.status(500).json({ erro: 'Erro no servidor' });
    }
});

module.exports = router;
