import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/file`;

const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post(`${API_URL}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    responseType: 'text' // Si el backend responde con texto plano
  });

  return response.data;
};

const FileUploadService = {
  uploadFile
};

export default FileUploadService;
