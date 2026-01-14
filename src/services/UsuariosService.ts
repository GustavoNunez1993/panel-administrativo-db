import axios from 'axios';
import Swal from 'sweetalert2';
import { Usuario } from '../components/usuarios/IUsuario';

const API_URL = import.meta.env.VITE_API_URL + '/auth';

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('ya-token')}`,
});

/* ===============================
   LISTAR USUARIOS PAGINADO
================================ */
export interface FiltroUsuarios {
  page: number;
  size: number;
  order: string;
  asc: boolean;
  parametro?: string;
}

const filterUsuarios = async ({
  page,
  size,
  order,
  asc,
  parametro,
}: FiltroUsuarios): Promise<any> => {
  let url = `${API_URL}/users/filter?pageNumber=${page}&pageSize=${size}&order=${order}&asc=${asc}`;

  if (parametro && parametro.trim() !== '') {
    url += `&parametro=${encodeURIComponent(parametro.trim())}`;
  }

  const res = await axios.get(url, {
    headers: authHeader(),
  });

  return res.data; // PageResponse
};

/* ===============================
   CREAR USUARIO
================================ */
const crearUsuario = async (data: any): Promise<any> => {
  try {
    const res = await axios.post(`${API_URL}/signup`, data, {
      headers: authHeader(),
    });

    Swal.fire('Usuario creado', 'Usuario registrado correctamente', 'success');
    return res.data;
  } catch (error: any) {
    Swal.fire(
      'Error',
      error?.response?.data?.message || 'Error al crear usuario',
      'error'
    );
    throw error;
  }
};

/* ===============================
   ACTUALIZAR USUARIO
================================ */
const actualizarUsuario = async (id: number, data: Usuario): Promise<Usuario> => {
  try {
    const res = await axios.put(`${API_URL}/users/${id}`, data, {
      headers: authHeader(),
    });

    Swal.fire('Usuario actualizado', 'Datos guardados', 'success');
    return res.data;
  } catch (error: any) {
    Swal.fire(
      'Error',
      error?.response?.data?.message || 'Error al actualizar usuario',
      'error'
    );
    throw error;
  }
};

const me = async (): Promise<Usuario> => {
  const res = await axios.get(`${API_URL}/users/me`, {
    headers: authHeader(),
  });
  return res.data;
};


const UsuariosService = {
  me,
  filterUsuarios,
  crearUsuario,
  actualizarUsuario,
};

export default UsuariosService;
