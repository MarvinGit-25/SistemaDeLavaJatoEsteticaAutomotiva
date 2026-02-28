import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import api from '../api'

export default function Home() {
    const [servicos, setServicos] = useState([])

    useEffect(() => {
        api.get('/servicos').then(r => setServicos(r.data)).catch(() => { })
    }, [])

    return (
        <>
            <section className="hero">
                <h1>Seu carro <span>brilhando</span> como novo</h1>
                <p>Agende a lavagem do seu veículo de forma rápida e prática. Escolha o serviço ideal e o melhor horário para você.</p>
                <div className="hero-actions">
                    <Link to="/agendar"><button className="btn-primary">Agendar Agora</button></Link>
                    <a href="#servicos"><button className="btn-secondary">Ver Serviços</button></a>
                </div>
            </section>

            <section className="servicos-section" id="servicos">
                <h2>Nossos <span>Serviços</span></h2>
                <div className="servicos-grid">
                    {servicos.map(s => (
                        <div className="servico-card" key={s.id}>
                            <h3>{s.nome}</h3>
                            <p>{s.descricao}</p>
                            <div className="preco">R$ {Number(s.preco).toFixed(2)}</div>
                            <div className="duracao">⏱ {s.duracao_min} minutos</div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
