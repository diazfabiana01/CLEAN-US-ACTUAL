import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserPortal = () => {
    const { isLoggedIn, currentUser, logout } = useAuth();
    const navigate = useNavigate();
    
    // Redirigir si no hay sesión
    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/');
        }
    }, [isLoggedIn, navigate]);

    // Estados
    const [serviceForm, setServiceForm] = useState({ date: '', operators: '', days: '' });
    const [orderSummary, setOrderSummary] = useState(null);
    const [history, setHistory] = useState([]);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    
    // Constante de precio
    const PRICE_PER_OPERATOR_PER_DAY = 25000;

    // Cargar historial
    const fetchHistory = async () => {
        const token = localStorage.getItem('cleanusToken');
        try {
            const response = await fetch('http://localhost:3000/api/services', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setHistory(data);
            }
        } catch (error) {
            console.error('Error cargando historial:', error);
        }
    };

    useEffect(() => {
        if (isLoggedIn) fetchHistory();
    }, [isLoggedIn]);

    // Calcular Total
    const handleCalculate = () => {
        const { date, operators, days } = serviceForm;
        if (!date || !operators || !days) {
            alert('Completa todos los campos');
            return;
        }
        
        const total = parseInt(operators) * parseInt(days) * PRICE_PER_OPERATOR_PER_DAY;
        setOrderSummary({ date, operators, days, total });
    };

    // Procesar Pago (Crear Servicio)
    const handlePayment = async () => {
        if (!window.confirm('¿Confirmar pago?')) return;

        const token = localStorage.getItem('cleanusToken');
        try {
            const response = await fetch('http://localhost:3000/api/services', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    serviceDate: serviceForm.date,
                    operatorCount: serviceForm.operators,
                    serviceDays: serviceForm.days
                })
            });

            if (response.ok) {
                setShowConfirmModal(true);
                setServiceForm({ date: '', operators: '', days: '' });
                setOrderSummary(null);
                fetchHistory(); // Recargar historial
            } else {
                alert('Error al crear el servicio');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    // Formatear moneda
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(amount);
    };

    return (
        <>
            <Navbar isLoggedIn={isLoggedIn} user={currentUser} onLogout={logout} />
            
            <div className="user-portal">
                <div className="portal-header">
                    <div className="container">
                        <h1>Portal de Usuario</h1>
                        <div className="user-info">
                            <span>Bienvenido, {currentUser?.full_name}</span>
                        </div>
                    </div>
                </div>

                <div className="portal-content">
                    {/* Formulario */}
                    <div className="service-form">
                        <h2>Programar Nuevo Servicio</h2>
                        <form>
                            <div className="form-group">
                                <label>Fecha del Servicio</label>
                                <input 
                                    type="date" 
                                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                                    value={serviceForm.date}
                                    onChange={(e) => setServiceForm({...serviceForm, date: e.target.value})}
                                />
                            </div>
                            <div className="form-group">
                                <label>Número de Operarios</label>
                                <select value={serviceForm.operators} onChange={(e) => setServiceForm({...serviceForm, operators: e.target.value})}>
                                    <option value="">Seleccionar...</option>
                                    {[1,2,3,4].map(n => <option key={n} value={n}>{n} Operario{n > 1 ? 's' : ''}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Días</label>
                                <select value={serviceForm.days} onChange={(e) => setServiceForm({...serviceForm, days: e.target.value})}>
                                    <option value="">Seleccionar...</option>
                                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Día{n > 1 ? 's' : ''}</option>)}
                                </select>
                            </div>
                            <button type="button" className="btn-secondary" onClick={handleCalculate}>Calcular Total</button>
                        </form>

                        {orderSummary && (
                            <div className="order-summary" style={{display: 'block'}}>
                                <h3>Orden de Cobro</h3>
                                <div className="order-details">
                                    <div className="order-row"><span>Fecha:</span> <span>{orderSummary.date}</span></div>
                                    <div className="order-row"><span>Total:</span> <span>{formatCurrency(orderSummary.total)}</span></div>
                                </div>
                                <button className="btn-primary" onClick={handlePayment}>Proceder al Pago</button>
                            </div>
                        )}
                    </div>

                    {/* Historial */}
                    <div className="service-history">
                        <h2>Historial de Servicios</h2>
                        <div className="history-list">
                            {history.length === 0 ? <p>No tienes servicios programados.</p> : history.map(service => (
                                <div key={service.id} className="history-item">
                                    <div className="history-item-detail"><strong>Fecha</strong> {new Date(service.service_date).toLocaleDateString()}</div>
                                    <div className="history-item-detail"><strong>Operarios</strong> {service.operator_count}</div>
                                    <div className="history-item-detail"><strong>Total</strong> {formatCurrency(service.total_cost)}</div>
                                    <div className="history-item-detail"><span className={`history-item-status ${service.status}`}>{service.status}</span></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Modal isOpen={showConfirmModal} onClose={() => setShowConfirmModal(false)}>
                <div className="success-modal">
                    <i className="fas fa-check-circle success-icon"></i>
                    <h2>¡Solicitud Exitosa!</h2>
                    <p>Tu servicio ha sido programado.</p>
                    <button className="btn-primary" onClick={() => setShowConfirmModal(false)}>Entendido</button>
                </div>
            </Modal>
        </>
    );
};

export default UserPortal;


