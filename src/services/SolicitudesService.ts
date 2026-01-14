import axios from 'axios';
import Swal from 'sweetalert2';
import { Solicitud } from '../components/Solicitudes/interfaces/ISolicitud';

const API_URL = import.meta.env.VITE_API_URL + '/solicitud-api';

const create = async (solicitud: Solicitud): Promise<any> => {
  try {
    const response = await axios.post(`${API_URL}`, solicitud);
    Swal.fire('Registro Exitoso', response.data.mensaje, 'success');
    return response.data;
  } catch (error: any) {
    const message = error?.response?.data?.mensaje || 'Error desconocido en el servidor';
    throw { response: { data: { mensaje: message } } };
  }
};

const aprobarSolicitud = async (solicitud: Solicitud): Promise<any> => {
  try {
    const response = await axios.put(`${API_URL}/aprobar/${solicitud.id}`, solicitud);
    Swal.fire('Solicitud Aprobada', response.data.mensaje, 'success');
    return response.data;
  } catch (error: any) {
    const message = error?.response?.data?.mensaje || 'Error desconocido al aprobar';
    Swal.fire('Error al aprobar la solicitud', message, 'error');
    throw new Error(message);
  }
};

const rechazarSolicitud = async (solicitud: Solicitud): Promise<any> => {
  try {
    return await axios.put(`${API_URL}/rechazar/${solicitud.id}`, solicitud);
  } catch (error: any) {
    const message = error?.response?.data?.mensaje || 'Error al rechazar';
    Swal.fire('Error al modificar registro', message, 'error');
    throw new Error(message);
  }
};

const update = async (id: number, solicitud: Solicitud): Promise<any> => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, solicitud);
    Swal.fire('Solicitud modificada', response.data.mensaje, 'success');
    return response.data;
  } catch (error: any) {
    const message = error?.response?.data?.mensaje || 'Error al modificar la solicitud';
    Swal.fire('Error al modificar', message, 'error');
    throw new Error(message);
  }
};

const verDetallesSolicitud = async (solicitud: Solicitud): Promise<any> => {
  try {
    const response = await axios.get(`${API_URL}/${solicitud.id}`);
    return response.data; // 👈 solo devolvés los datos que necesitás
  } catch (error: any) {
    const message = error?.response?.data?.mensaje || 'Error al obterner registro de la solicitud';
    Swal.fire('Error ', message, 'error');
    throw new Error(message);
  }
};



export interface FiltroSolicitudes {
  page: number;
  size: number;
  order: string;
  asc: boolean;
  parametro?: string;
}

const filter = async ({
  page,
  size,
  order,
  asc,
  parametro
}: FiltroSolicitudes): Promise<any> => {
  let url = `${API_URL}/filter?pageNumber=${page}&pageSize=${size}&order=${order}&asc=${asc}`;
  if (parametro) url += `&parametro=${encodeURIComponent(parametro)}`;

  const response = await axios.get(url);
  return response.data;
};

const filterAprobadas = async ({
  page,
  size,
  order,
  asc,
  parametro
}: FiltroSolicitudes): Promise<any> => {
  let url = `${API_URL}/filter-aprobadas?pageNumber=${page}&pageSize=${size}&order=${order}&asc=${asc}`;
  if (parametro) url += `&parametro=${encodeURIComponent(parametro)}`;

  const response = await axios.get(url);
  return response.data;
};

const SolicitudesService = {
  create,
  aprobarSolicitud,
  rechazarSolicitud,
  filter,
  filterAprobadas,
  update,
  verDetallesSolicitud
};

export default SolicitudesService;
