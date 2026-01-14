import axios from 'axios';
import Swal from 'sweetalert2';
import { Cajas } from '../components/cajas/ICajas';

const API_URL = import.meta.env.VITE_API_URL + '/cajas';

/* ===============================
   LISTAR CAJAS
================================ */
const listarCajas = async (): Promise<Cajas[]> => {
  const token = localStorage.getItem('ya-token');

  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/* ===============================
   OBTENER POR ID
================================ */
const obtenerCaja = async (id: number): Promise<Cajas> => {
  const token = localStorage.getItem('ya-token');

  const response = await axios.get(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/* ===============================
   CREAR CAJA
================================ */
const crearCaja = async (caja: Cajas): Promise<Cajas> => {
  try {
    const token = localStorage.getItem('ya-token');

    const response = await axios.post(API_URL, caja, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    Swal.fire('Caja creada', 'La caja fue creada correctamente', 'success');
    return response.data;

  } catch (error: any) {
  const backendData = error?.response?.data;

  const message =
    backendData?.error ||
    backendData?.message ||
    'Error al crear la caja';

  Swal.fire({
    icon: 'error',
    title: 'No se pudo crear la caja',
    text: message,
    didOpen: () => {
      const container = document.querySelector('.swal2-container') as HTMLElement;
      if (container) container.style.zIndex = '2000';
    }
  });

  throw error;
}

};

/* ===============================
   ACTUALIZAR CAJA
================================ */
const actualizarCaja = async (caja: Cajas): Promise<Cajas> => {
  try {
    if (!caja.id) {
      throw new Error('ID de caja requerido');
    }

    const token = localStorage.getItem('ya-token');

    const response = await axios.put(`${API_URL}/${caja.id}`, caja, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    Swal.fire('Caja actualizada', 'Datos actualizados correctamente', 'success');
    return response.data;

  } catch (error: any) {
  const backendData = error?.response?.data;

  const message =
    backendData?.error ||
    backendData?.message ||
    'Error al modificar la caja';

  Swal.fire({
    icon: 'error',
    title: 'No se pudo modificar la caja',
    text: message,
    didOpen: () => {
      const container = document.querySelector('.swal2-container') as HTMLElement;
      if (container) container.style.zIndex = '2000';
    }
  });

  throw error;
}
};

/* ===============================
   ELIMINAR CAJA
================================ */
const eliminarCaja = async (id: number): Promise<void> => {
  try {
    const token = localStorage.getItem('ya-token');

    await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    Swal.fire('Caja eliminada', 'La caja fue eliminada correctamente', 'success');

  } catch (error: any) {
    const backendData = error?.response?.data;

    const message =
      backendData?.error ||
      backendData?.message ||
      'Error al eliminar la caja';

    Swal.fire({
      icon: 'error',
      title: 'No se pudo eliminar la caja',
      text: message,
    });

    throw error;
  }
};

const CajasService = {
  listarCajas,
  obtenerCaja,
  crearCaja,
  actualizarCaja,
  eliminarCaja,
};

export default CajasService;
