import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const { isLoggedIn, currentUser, login, logout } = useAuth();
    const navigate = useNavigate();
    
    // Estados para los modales
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Estados para formularios
    const [loginData, setLoginData] = useState({ loginEmail: '', loginPassword: '' });
    const [registerData, setRegisterData] = useState({
        fullName: '', email: '', phone: '', password: '', confirmPassword: '',
        street: '', number: '', city: '', zipCode: ''
    });
    const [idDocument, setIdDocument] = useState(null);

    // Manejo de Login
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:3000/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(loginData)
            });
            const data = await response.json();
            
            if (response.ok) {
                login(data.user, data.token);
                setShowLogin(false);
                navigate('/portal');
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error al conectar con el servidor');
        }
    };

    // Manejo de Registro
    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        if (registerData.password !== registerData.confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }

        const formData = new FormData();
        Object.keys(registerData).forEach(key => formData.append(key, registerData[key]));
        if (idDocument) formData.append('idDocument', idDocument);

        try {
            const response = await fetch('http://localhost:3000/api/users/register', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();

            if (response.ok) {
                setShowRegister(false);
                setShowSuccess(true);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error al registrar');
        }
    };

    return (
        <>
            <Navbar 
                onOpenLogin={() => setShowLogin(true)} 
                onOpenRegister={() => setShowRegister(true)}
                isLoggedIn={isLoggedIn}
                user={currentUser}
                onLogout={logout}
            />

            {/* Sección Hero */}
            <section id="home" class="hero">
                <div class="hero-container">
                    <div class="hero-content">
                        <h1>Servicios de Limpieza <span class="highlight">Confiables y Profesionales</span></h1>
                        <p>En CLEANUS conectamos tu hogar u oficina con personal de limpieza calificado, verificado y de confianza. Simplificamos el proceso para que tengas más tiempo para lo que realmente importa.</p>
                        <div class="hero-buttons">
                            <button class="btn-primary" onClick={() => isLoggedIn ? navigate('/portal') : setShowRegister(true)}>Solicitar Servicio</button>
                            <button class="btn-secondary" onClick={() => document.getElementById('services').scrollIntoView({behavior: 'smooth'})}>Ver Servicios</button>
                        </div>
                    </div>
                    <div class="hero-image">
                        <i class="fas fa-home hero-icon"></i>
                    </div>
                </div>
            </section>

            {/* Sección Beneficios */}
            <section id="services" class="benefits">
                <div class="container">
                    <h2>¿Por qué elegir CLEANUS?</h2>
                    <div class="benefits-grid">
                        <div class="benefit-card">
                            <i class="fas fa-shield-alt"></i>
                            <h3>Personal Verificado</h3>
                            <p>Todo nuestro personal pasa por un riguroso proceso de verificación de antecedentes y referencias.</p>
                        </div>
                        <div class="benefit-card">
                            <i class="fas fa-clock"></i>
                            <h3>Proceso Rápido</h3>
                            <p>En menos de 30 minutos recibirás la información completa del operario asignado a tu servicio.</p>
                        </div>
                        <div class="benefit-card">
                            <i class="fas fa-star"></i>
                            <h3>Calidad Garantizada</h3>
                            <p>Personal capacitado y con experiencia comprobada en servicios de limpieza profesional.</p>
                        </div>
                        {/* Agregando el resto de tarjetas */}
                        <div class="benefit-card">
                            <i class="fas fa-headset"></i>
                            <h3>Soporte 24/7</h3>
                            <p>Nuestro equipo está disponible para resolver cualquier duda o inconveniente que puedas tener.</p>
                        </div>
                        <div class="benefit-card">
                            <i class="fas fa-mobile-alt"></i>
                            <h3>Fácil de Usar</h3>
                            <p>Plataforma intuitiva que te permite programar y gestionar tus servicios desde cualquier dispositivo.</p>
                        </div>
                        <div class="benefit-card">
                            <i class="fas fa-money-bill-wave"></i>
                            <h3>Precios Transparentes</h3>
                            <p>Sin costos ocultos. Conoce el precio exacto antes de confirmar tu servicio.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Sección Nosotros */}
            <section id="about" class="about">
                <div class="container">
                    <div class="about-content">
                        <div class="about-text">
                            <h2>Sobre CLEANUS</h2>
                            <p>Somos una empresa comprometida con facilitar la contratación de servicios de limpieza confiables y profesionales. Valoramos tanto a nuestros clientes como a nuestros operarios, creando un ambiente de confianza y respeto mutuo.</p>
                            <p>Nuestro equipo trabaja incansablemente para garantizar que cada servicio cumpla con los más altos estándares de calidad y profesionalismo.</p>
                        </div>
                        <div class="about-stats">
                            <div class="stat">
                                <h3>500+</h3>
                                <p>Clientes Satisfechos</p>
                            </div>
                            <div class="stat">
                                <h3>50+</h3>
                                <p>Operarios Certificados</p>
                            </div>
                            <div class="stat">
                                <h3>99%</h3>
                                <p>Satisfacción del Cliente</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modales */}
            <Modal isOpen={showLogin} onClose={() => setShowLogin(false)} title="Iniciar Sesión">
                <form onSubmit={handleLoginSubmit}>
                    <div className="form-group">
                        <label>Correo Electrónico</label>
                        <input type="email" required value={loginData.loginEmail} onChange={(e) => setLoginData({...loginData, loginEmail: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <input type="password" required value={loginData.loginPassword} onChange={(e) => setLoginData({...loginData, loginPassword: e.target.value})} />
                    </div>
                    <button type="submit" className="btn-primary">Iniciar Sesión</button>
                    <p className="register-link">¿No tienes cuenta? <a href="#" onClick={(e) => { e.preventDefault(); setShowLogin(false); setShowRegister(true); }}>Regístrate aquí</a></p>
                </form>
            </Modal>

            <Modal isOpen={showRegister} onClose={() => setShowRegister(false)} title="Registro de Cliente">
                <form onSubmit={handleRegisterSubmit}>
                    <div className="form-group">
                        <label>Nombre Completo *</label>
                        <input type="text" required value={registerData.fullName} onChange={(e) => setRegisterData({...registerData, fullName: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Correo Electrónico *</label>
                        <input type="email" required value={registerData.email} onChange={(e) => setRegisterData({...registerData, email: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Teléfono *</label>
                        <input type="tel" required value={registerData.phone} onChange={(e) => setRegisterData({...registerData, phone: e.target.value})} />
                    </div>
                    
                    <div className="address-section">
                        <h3>Dirección</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Calle *</label>
                                <input type="text" required value={registerData.street} onChange={(e) => setRegisterData({...registerData, street: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Número *</label>
                                <input type="text" required value={registerData.number} onChange={(e) => setRegisterData({...registerData, number: e.target.value})} />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Ciudad *</label>
                                <input type="text" required value={registerData.city} onChange={(e) => setRegisterData({...registerData, city: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Código Postal</label>
                                <input type="text" value={registerData.zipCode} onChange={(e) => setRegisterData({...registerData, zipCode: e.target.value})} />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Contraseña *</label>
                        <input type="password" required value={registerData.password} onChange={(e) => setRegisterData({...registerData, password: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Confirmar Contraseña *</label>
                        <input type="password" required value={registerData.confirmPassword} onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Documento de Identidad (PDF) *</label>
                        <input type="file" accept=".pdf" required onChange={(e) => setIdDocument(e.target.files[0])} />
                    </div>
                    <button type="submit" className="btn-primary">Registrarse</button>
                </form>
            </Modal>

            <Modal isOpen={showSuccess} onClose={() => { setShowSuccess(false); setShowLogin(true); }}>
                <div className="success-modal">
                    <i className="fas fa-check-circle success-icon"></i>
                    <h2>¡Registro Exitoso!</h2>
                    <p>Tu cuenta ha sido creada correctamente.</p>
                    <button className="btn-primary" onClick={() => { setShowSuccess(false); setShowLogin(true); }}>Iniciar Sesión</button>
                </div>
            </Modal>
        </>
    );
};

export default Home;


