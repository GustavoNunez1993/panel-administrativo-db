import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import NavbarComponent from './components/Menu/NavbarComponent';
import PrivateRoute from './security/PrivateRoute';
import LoginComponent from './components/Login/LoginComponent';
import PersonasComponent from './components/Personas/PersonasComponent';
import DashboardComponent from './components/Menu/DashboardComponent';
import SolicitudesComponent from './components/Solicitudes/SolicitudesComponent';
import SolicitudesActivasComponent from './components/Solicitudes/SolicitudesActivasComponent';
import UploadFileComponent from './components/UploadFiles/UploadFileComponent';
import PeticionesComponent from './components/HistoricoSolicitudes/PeticionesComponent';
import CajasComponent from './components/cajas/CajasComponent';
import FilialComponent from './components/filiales/FilialComponent';
import UsuariosComponent from './components/usuarios/UsuariosComponent';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('ya-token');
    setIsAuthenticated(!!token);
  }, []);

  useEffect(() => {
    // Escuchamos cambios en localStorage (por ejemplo, desde Login)
    const handleStorageChange = () => {
      const token = localStorage.getItem('ya-token');
      setIsAuthenticated(!!token);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <Router>
      <div className="min-h-screen surface-ground flex flex-column">
        {isAuthenticated && <NavbarComponent />}

        <main className="flex-grow-1 p-4">
          <Routes>
            <Route path="/" element={<LoginComponent />} />
            <Route path="/dashboard" element={<PrivateRoute><DashboardComponent /></PrivateRoute>} />
            <Route path="/cajas" element={<PrivateRoute><CajasComponent /></PrivateRoute>} />
            <Route path="/filiales" element={<PrivateRoute><FilialComponent /></PrivateRoute>} />
            <Route path='/users' element={<PrivateRoute><UsuariosComponent /></PrivateRoute>} />
            <Route path="/personas" element={<PrivateRoute><PersonasComponent /></PrivateRoute>} />
            <Route path="/solicitudes" element={<PrivateRoute><SolicitudesComponent/></PrivateRoute>} />
            <Route path="/solicitudes-activas" element={<PrivateRoute><SolicitudesActivasComponent/></PrivateRoute>} />
            <Route path="/upload" element={<PrivateRoute><UploadFileComponent/></PrivateRoute>} />
            <Route path="/peticiones-realizadas" element={<PrivateRoute><PeticionesComponent/></PrivateRoute>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
