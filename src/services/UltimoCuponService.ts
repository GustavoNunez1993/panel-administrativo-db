import axios from "axios";
import { PedidoCompleto } from "../types/pedido";

const API_URL = import.meta.env.VITE_API_URL + "/ultimo-cupon";


const agregarUltimoCupon = async (
  sucursal: number,
  puntoExpedicion: string,
  tipo: string
): Promise<PedidoCompleto> => {
  const token = localStorage.getItem("ya-token");
  const url = `${API_URL}/${sucursal}/${puntoExpedicion}/${tipo}`;

  const response = await axios.get<PedidoCompleto>(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return response.data;
};



export default {
  agregarUltimoCupon,
};
