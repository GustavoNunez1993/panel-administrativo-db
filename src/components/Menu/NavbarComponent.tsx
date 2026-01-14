import React from 'react';
import { Menubar } from 'primereact/menubar';
import { useNavigate } from 'react-router-dom';
import { MenuItem } from 'primereact/menuitem';
import 'primeicons/primeicons.css';

const NavbarComponent = () => {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.clear();
    navigate('/');
  };

  const isLogin = !!localStorage.getItem('ya-token');
  if (!isLogin) return null;

  const items: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'pi pi-home',
      command: () => navigate('/dashboard'),
    },

    {
      label: 'Configuraciones',
      icon: 'pi pi-cog',
      items: [
        {
          label: 'Cajas',
          icon: 'pi pi-inbox',
          command: () => navigate('/cajas'),
        },
        {
          label: 'Filiales',
          icon: 'pi pi-building',
          command: () => navigate('/filiales'),
        },
        {
          label: 'Usuarios',
          icon: 'pi pi-users',
          command: () => navigate('/users'),
        },
      ],
    },

    {
      label: 'Salir',
      icon: 'pi pi-sign-out',
      command: cerrarSesion,
    },
  ];

  const start = (
    <span
      className="font-bold cursor-pointer"
      style={{ fontSize: '1.2rem', color: 'gray' }}
      onClick={() => navigate('/dashboard')}
    >
      <i className="pi pi-home" style={{ marginRight: '0.5rem' }}></i>
      Panel de Configuración
    </span>
  );

  return (
    <div className="card">
      <Menubar
        model={items}
        start={start}
        className="border-none"
      />
    </div>
  );
};

export default NavbarComponent;
