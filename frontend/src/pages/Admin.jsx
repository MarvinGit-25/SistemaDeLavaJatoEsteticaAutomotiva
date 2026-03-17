import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../api'

const STATUSES = ['todos', 'aguardando', 'confirmado', 'em_andamento', 'concluido', 'cancelado']

export default function Admin() {
    const [agendamentos, setAgendamentos] = useState([])
    const [filtro, setFiltro] = useState('todos')
    const [loading, setLoading] = useState(true)

    const carregar = () => {
        setLoading(true)
        api.get('/agendamentos')
            .then(r => setAgendamentos(r.data))
            .catch(() => toast.error('Erro ao carregar agendamentos'))
            .finally(() => setLoading(false))
    }

    useEffect(() => { carregar() }, [])

    const mudarStatus = async (id, status) => {
        try {
            await api.patch(`/agendamentos/${id}/status`, { status })
            toast.success('Status atualizado')
            carregar()
        } catch (err) {
            toast.error('Erro ao atualizar status')
        }
    }

    const formatDate = (d) => new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    const statusLabel = (s) => s.replace('_', ' ')

    const filtrados = filtro === 'todos' ? agendamentos : agendamentos.filter(a => a.status === filtro)

    return (
        <div className="admin-page">
            <h2>Painel <span>Administrativo</span></h2>

            <div className="admin-filters">
                {STATUSES.map(s => (
                    <button key={s} className={`btn-filter ${filtro === s ? 'active' : ''}`} onClick={() => setFiltro(s)}>
                        {s === 'todos' ? 'Todos' : statusLabel(s)}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="empty-state"><p>Carregando agendamentos...</p></div>
            ) : filtrados.length === 0 ? (
                <div className="empty-state"><p>Nenhum agendamento encontrado.</p></div>
            ) : (
                filtrados.map(a => (
                    <div className="agenda-card" key={a.id}>
                        <div className="agenda-info">
                            <h3>{a.servico_nome} — {a.cliente_nome}</h3>
                            <p>🚗 {a.veiculo_modelo} • {a.veiculo_placa} • 📞 {a.cliente_telefone || 'N/A'}</p>
                            <p>📅 {formatDate(a.data_hora)} • R$ {Number(a.preco).toFixed(2)}</p>
                        </div>
                        <div className="agenda-actions">
                            <span className={`badge ${a.status}`}>{statusLabel(a.status)}</span>
                            {a.status !== 'concluido' && a.status !== 'cancelado' && (
                                <select className="admin-select" value={a.status} onChange={e => mudarStatus(a.id, e.target.value)}>
                                    <option value="aguardando">Aguardando</option>
                                    <option value="confirmado">Confirmado</option>
                                    <option value="em_andamento">Em andamento</option>
                                    <option value="concluido">Concluído</option>
                                    <option value="cancelado">Cancelado</option>
                                </select>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}
