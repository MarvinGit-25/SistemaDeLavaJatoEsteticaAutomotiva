import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import InputMask from 'react-input-mask'
import api from '../api'

export default function RecuperarSenha() {
    const [form, setForm] = useState({ telefone: '', novaSenha: '' })
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (form.novaSenha.length < 6) {
            return toast.error('A senha deve ter pelo menos 6 caracteres')
        }

        setLoading(true)
        try {
            await api.post('/auth/reset-password', form)
            toast.success('Senha atualizada com sucesso!')
            navigate('/login')
        } catch (err) {
            toast.error(err.response?.data?.erro || 'Erro ao recuperar senha')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="page-container">
                <h2>Recuperar <span>Senha</span></h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Telefone Cadastrado</label>
                        <InputMask
                            mask="(99) 99999-9999"
                            name="telefone"
                            placeholder="(00) 00000-0000"
                            value={form.telefone}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Nova Senha</label>
                        <input
                            name="novaSenha"
                            type="password"
                            placeholder="Mínimo 6 caracteres"
                            value={form.novaSenha}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button className="btn-submit" type="submit" disabled={loading}>
                        {loading ? 'Processando...' : 'Atualizar Senha'}
                    </button>
                </form>
                <div className="form-footer">
                    Lembrou a senha? <Link to="/login">Voltar ao Login</Link>
                </div>
            </div>
        </div>
    )
}
