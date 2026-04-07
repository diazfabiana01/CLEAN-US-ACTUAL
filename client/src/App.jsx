import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import UserPortal from './pages/UserPortal';
import './index.css'; // Importar los estilos globales

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portal" element={<UserPortal />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
