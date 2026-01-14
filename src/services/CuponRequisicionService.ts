import axios from "axios";
import { PedidoCompleto } from "../types/pedido";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const obtenerPorRequisicion = async (
  sucursal: string,
  numeroCupon: string,
  puntoExpedicion: string
): Promise<PedidoCompleto> => {
  const token = localStorage.getItem("ya-token");

  const response = await api.get<PedidoCompleto>(
    `/cupon-requisicion/${sucursal}/${numeroCupon}/${puntoExpedicion}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export default {
  obtenerPorRequisicion,
};
