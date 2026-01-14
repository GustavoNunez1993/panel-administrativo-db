import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Estilos de PrimeReact
import 'primereact/resources/themes/lara-light-cyan/theme.css'; // celeste
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css'; // PrimeFlex para utilidades CSS tipo Bootstrap


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
