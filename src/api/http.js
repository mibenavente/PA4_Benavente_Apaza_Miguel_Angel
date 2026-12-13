import axios from 'axios';

// Instancia centralizada: todas las llamadas HTTP pasan por aquí.
const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor de respuesta: traduce los códigos HTTP y los errores de red
// a mensajes comprensibles para el usuario.
http.interceptors.response.use(
  (response) => response,
  (error) => {
    let mensaje;
    if (error.code === 'ECONNABORTED') {
      mensaje = 'La solicitud tardó demasiado. Intente nuevamente.';
    } else if (!error.response) {
      mensaje = 'No se pudo conectar con el servidor.';
    } else if (error.response.status === 404) {
      mensaje = 'El recurso solicitado no existe.';
    } else if (error.response.status >= 500) {
      mensaje = 'Error del servidor. Intente más tarde.';
    } else {
      mensaje = 'La solicitud no es válida.';
    }
    return Promise.reject(new Error(mensaje));
  }
);

export default http;
