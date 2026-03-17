import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../api'

export default function Home() {
    const [servicos, setServicos] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.get('/servicos')
            .then(r => setServicos(r.data))
            .catch(() => toast.error('Erro ao carregar serviços'))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="home">
            <section className="hero">
                <h1>Pato <span>Estética Automotiva</span></h1>
                <p>O cuidado premium que o seu veículo merece. Detalhamento, polimento e proteção com excelência e paixão.</p>
                <div className="hero-actions">
                    <Link to="/agendar"><button className="btn-primary">Agendar Agora</button></Link>
                    <a href="#servicos"><button className="btn-secondary">Ver Serviços</button></a>
                </div>
            </section>

            <section className="servicos-section" id="servicos">
                <h2>Nossos <span>Serviços</span></h2>
                <div className="servicos-grid">
                    {loading ? (
                        <div className="empty-state">Carregando serviços...</div>
                    ) : servicos.length > 0 ? (
                        servicos.map(s => (
                            <div className="servico-card" key={s.id}>
                                <h3>{s.nome}</h3>
                                <p>{s.descricao}</p>
                                <div className="preco">R$ {Number(s.preco).toFixed(2)}</div>
                                <div className="duracao">⏱ {s.duracao_min} minutos</div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">Nenhum serviço disponível no momento.</div>
                    )}
                </div>
            </section>
        </div>
    )
}
