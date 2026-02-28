import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ user, logout }) {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => setIsOpen(!isOpen)
    const closeMenu = () => setIsOpen(false)

    return (
        <nav className="navbar">
            <Link to="/" className="logo" onClick={closeMenu}>Lava<span>Jato</span></Link>

            <button className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

            <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                {user ? (
                    <>
                        <Link to="/agendar" onClick={closeMenu}>Agendar</Link>
                        <Link to="/meus-agendamentos" onClick={closeMenu}>Meus Agendamentos</Link>
                        {user.role === 'admin' && <Link to="/admin" onClick={closeMenu}>Painel Admin</Link>}
                        <span className="user-greeting">Olá, {user.nome.split(' ')[0]}</span>
                        <button className="btn-logout" onClick={() => { logout(); closeMenu(); }}>Sair</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" onClick={closeMenu}>Entrar</Link>
                        <Link to="/cadastro" className="btn-nav" onClick={closeMenu}>Cadastrar</Link>
                    </>
                )}
            </div>
        </nav>
    )
}
