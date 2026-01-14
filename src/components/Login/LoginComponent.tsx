import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import AuthService, { Login } from '../../services/AuthService';

import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';

const LoginComponent: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.clear();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loginData: Login = { email, password };

    try {
      const response = await AuthService.signin(loginData);
      if (response.token) {
        localStorage.setItem('ya-user', JSON.stringify(response));
        localStorage.setItem('ya-token', response.token);
        Swal.fire('', 'Acceso Correcto', 'success');
        navigate('/dashboard');
      } else {
        Swal.fire('Mensaje del Sistema', 'Acceso Denegado. Credenciales Inválidas.', 'error');
      }
    } catch (error) {
      Swal.fire('Mensaje del Sistema', 'Error al intentar iniciar sesión.', 'error');
    }
  };

  return (
    <div className="flex justify-content-center align-items-center min-h-screen surface-ground px-3">
      <Card className="shadow-4 w-full sm:w-10 md:w-6 lg:w-4 xl:w-3 p-4">
        <h3 className="text-center text-900 mb-4">Acceso al Sistema Botica/Code100</h3>

        <form onSubmit={handleSubmit} className="flex flex-column gap-4">
          {/* Campo de correo electrónico */}
          <div>
            <label htmlFor="email" className="block text-900 mb-2 font-medium">Correo Electrónico</label>
            <span className="p-input-icon-left w-full">
              <i className="pi pi-envelope" />
              <InputText
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-5"
                placeholder="Correo"
                required
              />
            </span>
          </div>

          {/* Campo de contraseña */}
          <div>
            <label htmlFor="password" className="block text-900 mb-2 font-medium">Contraseña</label>
            <span className="p-input-icon-left w-full">
              <i className="pi pi-lock" />
              <Password
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                toggleMask
                feedback={false}
                className="w-full"
                inputClassName="w-full pl-5"
                placeholder="Contraseña"
              />
            </span>
          </div>

          {/* Botón de login */}
          <Button
            type="submit"
            label="Login"
            icon="pi pi-sign-in"
            className="w-full p-button-danger p-button-rounded font-medium"
            disabled={!email || !password}
          />

          {/* Link de olvido */}
 
        </form>
      </Card>
    </div>
  );
};

export default LoginComponent;
