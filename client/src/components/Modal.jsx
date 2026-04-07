import React from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal show" onClick={(e) => e.target.className.includes('modal') && onClose()}>
            <div className="modal-content">
                <span className="close" onClick={onClose}>&times;</span>
                {title && <h2>{title}</h2>}
                {children}
            </div>
        </div>
    );
};

export default Modal;


