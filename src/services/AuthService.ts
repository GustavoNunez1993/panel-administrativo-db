import axios, { AxiosError } from 'axios';
import Swal from 'sweetalert2';

const API_URL = import.meta.env.VITE_API_URL + '/auth';

const httpHeaders = {
  'Content-Type': 'application/json',
};

export interface Register {
  email: string;
  password: string;
}

export interface Login {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  message: string;
}

const signup = async (registerData: Register): Promise<AuthResponse> => {
  try {
    const response = await axios.post<AuthResponse>(`${API_URL}/signup`, 
        registerData, { headers: httpHeaders });
    return response.data;
  } catch (error) {
    handleError(error);
    throw error; // Retornamos el error para manejarlo si es necesario
  }
};

const signin = async (loginData: Login): Promise<AuthResponse> => {
  try {
    const response = await axios.post<AuthResponse>(`${API_URL}/signin`, loginData, { headers: httpHeaders });
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

const validarToken = (): boolean => {
  const token = localStorage.getItem('ya-token');
  if (!token) {
    window.location.href = '/login';
    return false;
  }
  return true;
};

const handleError = (error: AxiosError | Error) => {
  const errorMessage = axios.isAxiosError(error) && error.response?.data?.mensaje 
    ? error.response.data.mensaje
    : 'Ha ocurrido un error inesperado.';

  console.error('Error en el servicio de autenticación:', error);

  Swal.fire({
    title: 'Error al Iniciar Sesión!',
    text: errorMessage,
    icon: 'error',
    confirmButtonText: 'Aceptar',
  });

  throw new Error(errorMessage);
};

const AuthService = {
  signup,
  signin,
  validarToken,
};

export default AuthService;
