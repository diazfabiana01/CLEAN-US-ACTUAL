import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ onOpenLogin, onOpenRegister, isLoggedIn, user, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <i className="fas fa-sparkles"></i>
                    <span>CLEANUS</span>
                </div>
                <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                    <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Inicio</Link></li>
                    <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Servicios</a></li>
                    <li><a href="#about" onClick={() => setIsMenuOpen(false)}>Nosotros</a></li>
                    
                    {!isLoggedIn ? (
                        <>
                            <li><button className="btn-login" onClick={() => { onOpenLogin(); setIsMenuOpen(false); }}>Iniciar Sesión</button></li>
                            <li><button className="btn-register" onClick={() => { onOpenRegister(); setIsMenuOpen(false); }}>Registrarse</button></li>
                        </>
                    ) : (
                        <>
                            <li><span className="user-welcome">Hola, {user?.full_name?.split(' ')[0]}</span></li>
                            <li><Link to="/portal" className="btn-primary" onClick={() => setIsMenuOpen(false)}>Mi Portal</Link></li>
                            <li><button className="btn-logout" onClick={() => { onLogout(); setIsMenuOpen(false); }}>Salir</button></li>
                        </>
                    )}
                </ul>
                <div className="hamburger" onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;


