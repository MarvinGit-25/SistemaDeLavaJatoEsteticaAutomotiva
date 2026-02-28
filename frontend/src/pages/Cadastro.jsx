import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

export default function Cadastro({ onLogin }) {
    const [form, setForm] = useState({ nome: '', email: '', telefone: '', senha: '' })
    const [erro, setErro] = useState('')
    const navigate = useNavigate()

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErro('')
        try {
            await api.post('/auth/register', form)
            const { data } = await api.post('/auth/login', { email: form.email, senha: form.senha })
            onLogin(data.token, data.usuario)
            navigate('/')
        } catch (err) {
            setErro(err.response?.data?.erro || 'Erro ao cadastrar')
        }
    }

    return (
        <div className="page-container">
            <h2>Criar <span>Conta</span></h2>
            {erro && <div className="erro-msg">{erro}</div>}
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
                    <input name="telefone" placeholder="(00) 00000-0000" value={form.telefone} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Senha</label>
                    <input name="senha" type="password" placeholder="Mínimo 6 caracteres" value={form.senha} onChange={handleChange} required />
                </div>
                <button className="btn-submit" type="submit">Cadastrar</button>
            </form>
            <div className="form-footer">
                Já tem conta? <Link to="/login">Faça login</Link>
            </div>
        </div>
    )
}
