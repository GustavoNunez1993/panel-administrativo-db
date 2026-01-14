import axios from 'axios';
import Swal from 'sweetalert2';
import { SolicitudDetailsHistorico } from '../components/Solicitudes/interfaces/ISolicitudDetailsHistorico';

const API_URL = import.meta.env.VITE_API_URL + '/historico-consultas-ruc';

const verDetallesSolicitud = async (solicitudHistorico: SolicitudDetailsHistorico,
  fechaDesde: String, fechaHasta: String): Promise<any> => {
  try {
    const response = await axios.get(`${API_URL}/filter?usuario=${solicitudHistorico.idUsuario}&fechaDesde=${fechaDesde}&fechaHasta=${fechaHasta}`);
    return response.data;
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
  fechaDesde: string | null;
  fechaHasta: string | null;
  parametro: string
}

const filter = async ({
  page,
  size,
  order,
  asc,
  fechaDesde,
  fechaHasta,
  parametro
}: FiltroSolicitudes): Promise<any> => {
  let url = `${API_URL}/filter-groupby?pageNumber=${page}&pageSize=${size}&order=${order}&asc=${asc}`;

  if (fechaDesde) {
    url += `&fechaDesde=${encodeURIComponent(fechaDesde)}`;
  }

  if (fechaHasta) {
    url += `&fechaHasta=${encodeURIComponent(fechaHasta)}`;
  }

  if (parametro) {
    url += `&parametro=${encodeURIComponent(parametro)}`;
  }

  const response = await axios.get(url);
  return response.data;
};

const SolicitudesHistoricoService = {
  filter,
  verDetallesSolicitud
};

export default SolicitudesHistoricoService;
