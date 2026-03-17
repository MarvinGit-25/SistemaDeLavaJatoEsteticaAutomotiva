import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'

export default function Agendar() {
    const [servicos, setServicos] = useState([])
    const [form, setForm] = useState({ servico_id: '', veiculo_modelo: '', veiculo_placa: '', data_hora: '', observacoes: '' })
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        api.get('/servicos').then(r => {
            setServicos(r.data)
            if (r.data.length) setForm(f => ({ ...f, servico_id: r.data[0].id }))
        }).catch(() => { })
    }, [])

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await api.post('/agendamentos', form)
            toast.success('Agendamento criado com sucesso!')
            navigate('/meus-agendamentos')
        } catch (err) {
            toast.error(err.response?.data?.erro || 'Erro ao criar agendamento')
        } finally {
            setLoading(false)
        }
    }

    // Data mínima: hoje
    const hoje = new Date().toISOString().slice(0, 16)

    return (
        <div className="page-container" style={{ maxWidth: '600px' }}>
            <h2>Novo <span>Agendamento</span></h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Serviço</label>
                    <select name="servico_id" value={form.servico_id} onChange={handleChange} required>
                        {servicos.map(s => (
                            <option key={s.id} value={s.id}>{s.nome} — R$ {Number(s.preco).toFixed(2)} ({s.duracao_min}min)</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Modelo do veículo</label>
                    <input name="veiculo_modelo" placeholder="Ex: Civic 2020" value={form.veiculo_modelo} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Placa do veículo</label>
                    <input name="veiculo_placa" placeholder="ABC-1234" value={form.veiculo_placa} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Data e horário</label>
                    <input name="data_hora" type="datetime-local" min={hoje} value={form.data_hora} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Observações (opcional)</label>
                    <textarea name="observacoes" rows="3" placeholder="Alguma observação especial?" value={form.observacoes} onChange={handleChange}></textarea>
                </div>
                <button className="btn-submit" type="submit" disabled={loading}>
                    {loading ? 'Processando...' : 'Confirmar Agendamento'}
                </button>
            </form>
        </div>
    )
}
