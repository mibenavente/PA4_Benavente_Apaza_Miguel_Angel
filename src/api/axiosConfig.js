import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    let mensaje = 'Ocurrió un error inesperado';

    if (!error.response) {
      mensaje = 'No se pudo conectar con el servidor';
    } else if (error.response.status === 404) {
      mensaje = 'Recurso no encontrado';
    } else if (error.response.status >= 500) {
      mensaje = 'Error del servidor';
    } else if (error.response.data?.message) {
      mensaje = error.response.data.message;
    }

    return Promise.reject(new Error(mensaje));
  }
);

export default api;
