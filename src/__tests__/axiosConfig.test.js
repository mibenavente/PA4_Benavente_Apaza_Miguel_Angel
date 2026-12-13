import api from '../api/axiosConfig';

describe('axiosConfig interceptor', () => {
  const interceptorError = api.interceptors.response.handlers[0].rejected;

  test('convierte error 404 en "Recurso no encontrado"', async () => {
    await expect(
      interceptorError({ response: { status: 404 } })
    ).rejects.toThrow('Recurso no encontrado');
  });

  test('convierte error 500 en "Error del servidor"', async () => {
    await expect(
      interceptorError({ response: { status: 500 } })
    ).rejects.toThrow('Error del servidor');
  });

  test('convierte error sin respuesta en "No se pudo conectar con el servidor"', async () => {
    await expect(interceptorError({ request: {} })).rejects.toThrow(
      'No se pudo conectar con el servidor'
    );
  });
});
