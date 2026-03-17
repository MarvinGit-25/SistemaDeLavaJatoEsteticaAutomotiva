import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Agendar from './pages/Agendar'
import MeusAgendamentos from './pages/MeusAgendamentos'
import Admin from './pages/Admin'
import WhatsAppButton from './components/WhatsAppButton'
import RecuperarSenha from './pages/RecuperarSenha'

function App() {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')
        if (token && userData) setUser(JSON.parse(userData))
    }, [])

    const login = (token, userData) => {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(userData))
        setUser(userData)
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
    }

    return (
        <div className="app">
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#111827',
                        color: '#f1f5f9',
                        border: '1px solid rgba(255, 255, 255, 0.08)'
                    }
                }}
            />
            <Navbar user={user} logout={logout} />
            <WhatsAppButton />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={login} />} />
                <Route path="/cadastro" element={user ? <Navigate to="/" /> : <Cadastro onLogin={login} />} />
                <Route path="/recuperar-senha" element={user ? <Navigate to="/" /> : <RecuperarSenha />} />
                <Route path="/agendar" element={user ? <Agendar /> : <Navigate to="/login" />} />
                <Route path="/meus-agendamentos" element={user ? <MeusAgendamentos /> : <Navigate to="/login" />} />
                <Route path="/admin" element={user?.role === 'admin' ? <Admin /> : <Navigate to="/" />} />
            </Routes>
        </div>
    )
}

export default App
