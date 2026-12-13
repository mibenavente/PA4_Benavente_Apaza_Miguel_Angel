import api from '../api/axiosConfig';

export async function listarEventos({ titulo = '', tipo = '', fechaDesde = '', fechaHasta = '' } = {}) {
  const params = {};

  if (titulo.trim()) {
    params.titulo_like = titulo.trim();
  }
  if (tipo) {
    params.tipo = tipo;
  }
  if (fechaDesde) {
    params.fecha_gte = fechaDesde;
  }
  if (fechaHasta) {
    params.fecha_lte = fechaHasta;
  }

  const { data } = await api.get('/eventos', { params });
  return data;
}

export async function obtenerEvento(id) {
  const { data } = await api.get(`/eventos/${id}`);
  return data;
}

export async function crearEvento(evento) {
  const payload = {
    titulo: evento.titulo.trim(),
    tipo: evento.tipo,
    fecha: evento.fecha,
    hora: evento.hora,
    lugar: evento.lugar.trim(),
    descripcion: (evento.descripcion || '').trim(),
    cupo: Number(evento.cupo),
    inscritosCount: 0,
  };
  const { data } = await api.post('/eventos', payload);
  return data;
}

export async function actualizarEvento(id, evento) {
  const payload = {
    titulo: evento.titulo.trim(),
    tipo: evento.tipo,
    fecha: evento.fecha,
    hora: evento.hora,
    lugar: evento.lugar.trim(),
    descripcion: (evento.descripcion || '').trim(),
    cupo: Number(evento.cupo),
    inscritosCount: Number(evento.inscritosCount ?? 0),
  };
  const { data } = await api.put(`/eventos/${id}`, payload);
  return data;
}

export async function eliminarEvento(id) {
  const { data: inscripciones } = await api.get('/inscripciones', {
    params: { eventoId: id },
  });

  await Promise.all(
    inscripciones.map((inscripcion) => api.delete(`/inscripciones/${inscripcion.id}`))
  );

  await api.delete(`/eventos/${id}`);
}
