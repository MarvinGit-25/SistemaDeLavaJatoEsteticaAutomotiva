import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function MeusAgendamentos() {
    const [agendamentos, setAgendamentos] = useState([])

    const carregar = () => {
        api.get('/agendamentos/meus').then(r => setAgendamentos(r.data)).catch(() => { })
    }

    useEffect(() => { carregar() }, [])

    const cancelar = async (id) => {
        if (!confirm('Cancelar este agendamento?')) return
        await api.delete(`/agendamentos/${id}`)
        carregar()
    }

    const formatDate = (d) => new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    const statusLabel = (s) => s.replace('_', ' ')

    return (
        <div className="agendamentos-page">
            <h2>Meus <span>Agendamentos</span></h2>
            {agendamentos.length === 0 ? (
                <div className="empty-state">
                    <p>Você ainda não tem agendamentos.</p>
                    <Link to="/agendar"><button className="btn-primary">Agendar Agora</button></Link>
                </div>
            ) : (
                agendamentos.map(a => (
                    <div className="agenda-card" key={a.id}>
                        <div className="agenda-info">
                            <h3>{a.servico_nome}</h3>
                            <p>🚗 {a.veiculo_modelo} • {a.veiculo_placa}</p>
                            <p>📅 {formatDate(a.data_hora)} • R$ {Number(a.preco).toFixed(2)}</p>
                        </div>
                        <div className="agenda-actions">
                            <span className={`badge ${a.status}`}>{statusLabel(a.status)}</span>
                            {(a.status === 'aguardando' || a.status === 'confirmado') && (
                                <button className="btn-cancel" onClick={() => cancelar(a.id)}>Cancelar</button>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}
