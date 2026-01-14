import axios from "axios";
import Swal from "sweetalert2";

const API_URL = import.meta.env.VITE_API_URL + "/envio-mdware";

const enviarDocumento = async (documento: any): Promise<any> => {
  try {
      const token = localStorage.getItem("ya-token");

    const response = await axios.post(API_URL, documento, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      timeout: 30000,
    });

    return response.data;

  } catch (error: any) {
   /* const message =
      error?.response?.data ||
      error?.response?.data?.mensaje ||
      "Error al enviar al middleware";

    Swal.fire("Error", message, "error");*/
    throw error;
  }
};

const MiddlewareService = {
  enviarDocumento,
};

export default MiddlewareService;
