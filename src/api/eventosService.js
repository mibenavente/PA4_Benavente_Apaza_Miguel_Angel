import http from './http';

export const listarEventos = async ({ q = '', tipo = '' } = {}) => {
  const params = {};
  if (q) params.q = q;
  if (tipo) params.tipo = tipo;
  const { data } = await http.get('/eventos', { params });
  return data;
};

export const obtenerEvento = async (id) => (await http.get(`/eventos/${id}`)).data;

export const crearEvento = async (evento) => (await http.post('/eventos', evento)).data;

export const actualizarEvento = async (id, evento) =>
  (await http.put(`/eventos/${id}`, evento)).data;

export const eliminarEvento = async (id) => {
  await http.delete(`/eventos/${id}`);
};
