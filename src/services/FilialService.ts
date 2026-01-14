import axios from 'axios';
import Swal from 'sweetalert2';
import { Filial } from '../components/filiales/IFilial';

const API_URL = import.meta.env.VITE_API_URL + '/filial';

/* ===============================
   LISTAR Filial
================================ */
const listarFilial = async (): Promise<Filial[]> => {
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
const obtenerFilial = async (id: number): Promise<Filial> => {
  const token = localStorage.getItem('ya-token');

  const response = await axios.get(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/* ===============================
   CREAR Filial
================================ */
const crearFilial = async (Filial: Filial): Promise<Filial> => {
  try {
    const token = localStorage.getItem('ya-token');

    const response = await axios.post(API_URL, Filial, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    Swal.fire('Filial creada', 'La Filial fue creada correctamente', 'success');
    return response.data;

  } catch (error: any) {
  const backendData = error?.response?.data;

  const message =
    backendData?.error ||
    backendData?.message ||
    'Error al crear la Filial';

  Swal.fire({
    icon: 'error',
    title: 'No se pudo crear la Filial',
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
   ACTUALIZAR Filial
================================ */
const actualizarFilial = async (Filial: Filial): Promise<Filial> => {
  try {
    if (!Filial.id) {
      throw new Error('ID de Filial requerido');
    }

    const token = localStorage.getItem('ya-token');

    const response = await axios.put(`${API_URL}/${Filial.id}`, Filial, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    Swal.fire('Filial actualizada', 'Datos actualizados correctamente', 'success');
    return response.data;

  } catch (error: any) {
  const backendData = error?.response?.data;

  const message =
    backendData?.error ||
    backendData?.message ||
    'Error al modificar la Filial';

  Swal.fire({
    icon: 'error',
    title: 'No se pudo modificar la Filial',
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
   ELIMINAR Filial
================================ */
const eliminarFilial = async (id: number): Promise<void> => {
  try {
    const token = localStorage.getItem('ya-token');

    await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    Swal.fire('Filial eliminada', 'La Filial fue eliminada correctamente', 'success');

  } catch (error: any) {
    const backendData = error?.response?.data;

    const message =
      backendData?.error ||
      backendData?.message ||
      'Error al eliminar la Filial';

    Swal.fire({
      icon: 'error',
      title: 'No se pudo eliminar la Filial',
      text: message,
    });

    throw error;
  }
};

const FilialService = {
  listarFilial,
  obtenerFilial,
  crearFilial,
  actualizarFilial,
  eliminarFilial,
};

export default FilialService;
