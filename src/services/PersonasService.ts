import axios from 'axios';
import { Persona } from '../components/Personas/Interfaces/IPersonas';
import Swal from 'sweetalert2';

const API_URL = import.meta.env.VITE_API_URL + '/personas';

export interface FiltroPersonas {
    page: number;
    size: number;
    order: string;
    asc: boolean;
    parametro?: string;
    estado?: string[];
}

const filterPersonas = async ({
  page,
  size,
  order,
  asc,
  parametro,
  estado
}: FiltroPersonas): Promise<any> => {
  let url = `${API_URL}/filter?pageNumber=${page}&pageSize=${size}&order=${order}&asc=${asc}`;

  if (parametro && parametro.trim() !== '') {
    url += `&parametro=${encodeURIComponent(parametro.trim())}`;
  }

  if (estado && estado.length > 0) {
    estado.forEach(e => {
      url += `&estado=${encodeURIComponent(e)}`;
    });
  }

  const response = await axios.get(url);
  return response.data;
};



const updatePersonas = async (persona: Persona): Promise<any> => {
    try {
      const response = await axios.put(`${API_URL}/update/${persona.id}`, persona);
      Swal.fire('Datos de la Persona modidificada con exito', response.data.mensaje, 'success');
      return response.data;
    } catch (error: any) {
      const message = error?.response?.data?.mensaje || 'Error desconocido al ediitar los datos';
      Swal.fire('Error al editar los datos', message, 'error');
      throw new Error(message);
    }
  };
  

const PersonaService = {
    filterPersonas,
    updatePersonas
};

export default PersonaService;
