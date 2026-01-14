import axios from "axios";
import { PedidoCompleto } from "../types/pedido";

const API_URL = import.meta.env.VITE_API_URL + "/pedidos";

const obtenerFacturaPorCupon = async (
  sucursal: string,
  puntoExpedicion: string,
  numeroCupon: number,
  tipo: string
): Promise<PedidoCompleto> => {
  const token = localStorage.getItem("ya-token");
  const url = `${API_URL}/factura/${sucursal}/${puntoExpedicion}/${numeroCupon}/${tipo}`;

  const response = await axios.get<PedidoCompleto>(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const agregarUltimoCupon = async (
  sucursal: number,
  puntoExpedicion: string,
  tipo: string
): Promise<PedidoCompleto> => {
  const token = localStorage.getItem("ya-token");
  const url = `${API_URL}/ultimo-cupon/${sucursal}/${puntoExpedicion}/${tipo}`;

  const response = await axios.get<PedidoCompleto>(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

// =============================================
// 🚀 NUEVOS MÉTODOS PARA VAREJO
// =============================================
const obtenerFacturaPorCuponVarejo = async (
  sucursal: string,
  puntoExpedicion: string,
  numeroCupon: number,
  tipo: string
): Promise<PedidoCompleto> => {
  const token = localStorage.getItem("ya-token");
  const url = `${API_URL}/varejo/${sucursal}/${puntoExpedicion}/${numeroCupon}/${tipo}`;

  const response = await axios.get<PedidoCompleto>(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

const agregarUltimoCuponVarejo = async (
  sucursal: string,
  puntoExpedicion: string,
  tipo: string
): Promise<PedidoCompleto> => {
  const token = localStorage.getItem("ya-token");
  const url = `${API_URL}/varejo/ultimo-cupon/${sucursal}/${puntoExpedicion}/${tipo}`;

  const response = await axios.get<PedidoCompleto>(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};

export default {
  obtenerFacturaPorCupon,
  agregarUltimoCupon,
  obtenerFacturaPorCuponVarejo,
  agregarUltimoCuponVarejo,
};
