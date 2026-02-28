import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErro('')
        try {
            const { data } = await api.post('/auth/login', { email, senha })
            onLogin(data.token, data.usuario)
            navigate('/')
        } catch (err) {
            setErro(err.response?.data?.erro || 'Erro ao fazer login')
        }
    }

    return (
        <div className="page-container">
            <h2>Fazer <span>Login</span></h2>
            {erro && <div className="erro-msg">{erro}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Senha</label>
                    <input type="password" placeholder="Sua senha" value={senha} onChange={e => setSenha(e.target.value)} required />
                </div>
                <button className="btn-submit" type="submit">Entrar</button>
            </form>
            <div className="form-footer">
                Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
            </div>
        </div>
    )
}
