import api from '../api/axiosConfig';

export async function listarParticipantes() {
  const { data } = await api.get('/participantes');
  return data;
}

export async function crearParticipante(participante) {
  const emailNormalizado = participante.email.trim().toLowerCase();
  const { data: existentes } = await api.get('/participantes');

  const duplicado = existentes.some(
    (item) => (item.email || '').trim().toLowerCase() === emailNormalizado
  );

  if (duplicado) {
    throw new Error('Ya existe un participante con ese email');
  }

  const payload = {
    nombre: participante.nombre.trim(),
    email: participante.email.trim(),
    tipo: participante.tipo,
  };

  const { data } = await api.post('/participantes', payload);
  return data;
}
