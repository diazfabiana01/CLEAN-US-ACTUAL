import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Verificar sesión al cargar
        const savedUser = localStorage.getItem('cleanusCurrentUser');
        const token = localStorage.getItem('cleanusToken');

        if (savedUser && token) {
            setCurrentUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData, token) => {
        localStorage.setItem('cleanusCurrentUser', JSON.stringify(userData));
        localStorage.setItem('cleanusToken', token);
        setCurrentUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('cleanusCurrentUser');
        localStorage.removeItem('cleanusToken');
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        login,
        logout,
        isLoggedIn: !!currentUser,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};


