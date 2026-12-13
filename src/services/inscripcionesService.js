import api from '../api/axiosConfig';
import { obtenerFechaHoy } from '../utils/validaciones';

export async function listarInscripcionesPorEvento(eventoId) {
  const { data } = await api.get('/inscripciones', {
    params: { eventoId },
  });
  return data;
}

export async function inscribirParticipante({ eventoId, participanteId }) {
  const [{ data: evento }, { data: inscripciones }] = await Promise.all([
    api.get(`/eventos/${eventoId}`),
    api.get('/inscripciones', { params: { eventoId } }),
  ]);

  const yaInscrito = inscripciones.some(
    (inscripcion) => String(inscripcion.participanteId) === String(participanteId)
  );
  if (yaInscrito) {
    throw new Error('Este participante ya está inscrito en el evento');
  }

  const inscritosActuales = Number(evento.inscritosCount ?? inscripciones.length);
  if (inscritosActuales >= Number(evento.cupo)) {
    throw new Error('El evento no tiene cupos disponibles');
  }

  const nuevaInscripcion = {
    eventoId: Number(eventoId),
    participanteId: Number(participanteId),
    fecha: obtenerFechaHoy(),
  };

  const { data: creada } = await api.post('/inscripciones', nuevaInscripcion);
  await api.patch(`/eventos/${eventoId}`, {
    inscritosCount: inscritosActuales + 1,
  });

  return creada;
}

export async function cancelarInscripcion({ inscripcionId, eventoId }) {
  await api.delete(`/inscripciones/${inscripcionId}`);
  const { data: evento } = await api.get(`/eventos/${eventoId}`);
  const nuevoConteo = Math.max(0, Number(evento.inscritosCount || 0) - 1);
  await api.patch(`/eventos/${eventoId}`, { inscritosCount: nuevoConteo });
}
