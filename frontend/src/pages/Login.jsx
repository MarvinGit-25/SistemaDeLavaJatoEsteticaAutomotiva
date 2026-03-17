import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api'

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const { data } = await api.post('/auth/login', { email, senha })
            onLogin(data.token, data.usuario)
            toast.success(`Bem-vindo, ${data.usuario.nome.split(' ')[0]}!`)
            navigate('/')
        } catch (err) {
            toast.error(err.response?.data?.erro || 'Erro ao fazer login')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="page-container">
                <h2>Fazer <span>Login</span></h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Senha</label>
                        <input type="password" placeholder="Sua senha" value={senha} onChange={e => setSenha(e.target.value)} required />
                    </div>
                    <button className="btn-submit" type="submit" disabled={loading}>
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
                <div className="form-footer">
                    Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
                </div>
                <div className="form-footer" style={{ marginTop: '0.5rem' }}>
                    <Link to="/recuperar-senha" style={{ fontWeight: 'normal', color: 'var(--text-secondary)' }}>
                        Esqueceu a senha?
                    </Link>
                </div>
            </div>
        </div>
    )
}
