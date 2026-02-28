const express = require('express');
const pool = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const router = express.Router();

// Criar agendamento (cliente autenticado)
router.post('/', authMiddleware, async (req, res) => {
    const { servico_id, veiculo_modelo, veiculo_placa, data_hora, observacoes } = req.body;
    if (!servico_id || !data_hora)
        return res.status(400).json({ erro: 'Serviço e horário são obrigatórios' });

    try {
        const result = await pool.query(
            `INSERT INTO agendamentos (cliente_id, servico_id, veiculo_modelo, veiculo_placa, data_hora, observacoes)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
            [req.user.id, servico_id, veiculo_modelo, veiculo_placa, data_hora, observacoes]
        );
        res.status(201).json(result.rows[0]);
    } catch {
        res.status(500).json({ erro: 'Erro ao criar agendamento' });
    }
});

// Meus agendamentos (cliente)
router.get('/meus', authMiddleware, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT a.*, s.nome as servico_nome, s.preco, s.duracao_min
       FROM agendamentos a
       JOIN servicos s ON a.servico_id = s.id
       WHERE a.cliente_id = $1
       ORDER BY a.data_hora DESC`,
            [req.user.id]
        );
        res.json(result.rows);
    } catch {
        res.status(500).json({ erro: 'Erro ao buscar agendamentos' });
    }
});

// Todos os agendamentos (admin)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT a.*, s.nome as servico_nome, s.preco, c.nome as cliente_nome, c.telefone as cliente_telefone
       FROM agendamentos a
       JOIN servicos s ON a.servico_id = s.id
       JOIN clientes c ON a.cliente_id = c.id
       ORDER BY a.data_hora ASC`
        );
        res.json(result.rows);
    } catch {
        res.status(500).json({ erro: 'Erro ao buscar agendamentos' });
    }
});

// Atualizar status (admin)
router.patch('/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
    const { status } = req.body;
    const validos = ['aguardando', 'confirmado', 'em_andamento', 'concluido', 'cancelado'];
    if (!validos.includes(status))
        return res.status(400).json({ erro: 'Status inválido' });

    try {
        const result = await pool.query(
            'UPDATE agendamentos SET status=$1 WHERE id=$2 RETURNING *',
            [status, req.params.id]
        );
        if (!result.rows[0]) return res.status(404).json({ erro: 'Agendamento não encontrado' });
        res.json(result.rows[0]);
    } catch {
        res.status(500).json({ erro: 'Erro ao atualizar status' });
    }
});

// Cancelar agendamento (cliente dono ou admin)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const ag = await pool.query('SELECT * FROM agendamentos WHERE id=$1', [req.params.id]);
        if (!ag.rows[0]) return res.status(404).json({ erro: 'Agendamento não encontrado' });
        if (ag.rows[0].cliente_id !== req.user.id && req.user.role !== 'admin')
            return res.status(403).json({ erro: 'Sem permissão' });

        await pool.query('DELETE FROM agendamentos WHERE id=$1', [req.params.id]);
        res.json({ mensagem: 'Agendamento cancelado' });
    } catch {
        res.status(500).json({ erro: 'Erro ao cancelar agendamento' });
    }
});

// Horários ocupados num dia (para bloquear no calendário)
router.get('/ocupados', async (req, res) => {
    const { data } = req.query;
    if (!data) return res.status(400).json({ erro: 'Data obrigatória' });
    try {
        const result = await pool.query(
            `SELECT data_hora FROM agendamentos
       WHERE DATE(data_hora) = $1 AND status NOT IN ('cancelado')`,
            [data]
        );
        res.json(result.rows.map(r => r.data_hora));
    } catch {
        res.status(500).json({ erro: 'Erro ao buscar horários' });
    }
});

module.exports = router;
