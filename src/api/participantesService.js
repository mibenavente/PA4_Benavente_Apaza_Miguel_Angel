import http from './http';

export const listarParticipantes = async () => (await http.get('/participantes')).data;

export const crearParticipante = async (participante) =>
  (await http.post('/participantes', participante)).data;

// _expand trae los datos del participante junto con cada inscripción.
export const listarInscritos = async (eventoId) =>
  (await http.get('/inscripciones', { params: { eventoId: Number(eventoId), _expand: 'participante' } })).data;

// Regla de negocio: no duplicar inscripciones y respetar el cupo del evento.
export const inscribir = async (eventoId, participanteId) => {
  const evId = Number(eventoId);
  const pId = Number(participanteId);

  const { data: existentes } = await http.get('/inscripciones', {
    params: { eventoId: evId, participanteId: pId },
  });
  if (existentes.length > 0) {
    throw new Error('El participante ya está inscrito en este evento.');
  }

  const { data: evento } = await http.get(`/eventos/${evId}`);
  const { data: inscritos } = await http.get('/inscripciones', { params: { eventoId: evId } });
  if (inscritos.length >= Number(evento.cupo)) {
    throw new Error('El evento no tiene cupo disponible.');
  }

  return (await http.post('/inscripciones', { eventoId: evId, participanteId: pId })).data;
};
