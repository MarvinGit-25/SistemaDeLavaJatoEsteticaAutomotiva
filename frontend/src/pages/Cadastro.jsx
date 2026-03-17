import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import InputMask from 'react-input-mask'
import api from '../api'

export default function Cadastro({ onLogin }) {
    const [form, setForm] = useState({ nome: '', email: '', telefone: '', senha: '' })
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (form.senha.length < 6) {
            return toast.error('A senha deve ter pelo menos 6 caracteres')
        }

        setLoading(true)
        try {
            await api.post('/auth/register', form)
            const { data } = await api.post('/auth/login', { email: form.email, senha: form.senha })
            onLogin(data.token, data.usuario)
            toast.success('Conta criada com sucesso!')
            navigate('/')
        } catch (err) {
            toast.error(err.response?.data?.erro || 'Erro ao cadastrar')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="page-container">
                <h2>Criar <span>Conta</span></h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nome completo</label>
                        <input name="nome" placeholder="Seu nome" value={form.nome} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input name="email" type="email" placeholder="seu@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Telefone</label>
                        <InputMask
                            mask="(99) 99999-9999"
                            name="telefone"
                            placeholder="(00) 00000-0000"
                            value={form.telefone}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Senha</label>
                        <input name="senha" type="password" placeholder="Mínimo 6 caracteres" value={form.senha} onChange={handleChange} required />
                    </div>
                    <button className="btn-submit" type="submit" disabled={loading}>
                        {loading ? 'Cadastrando...' : 'Cadastrar'}
                    </button>
                </form>
                <div className="form-footer">
                    Já tem conta? <Link to="/login">Faça login</Link>
                </div>
            </div>
        </div>
    )
}
