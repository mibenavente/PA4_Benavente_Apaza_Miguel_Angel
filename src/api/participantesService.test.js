// Prueba de integración de la capa de servicios con la instancia HTTP simulada.
jest.mock('./http', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
}));

import http from './http';
import { inscribir } from './participantesService';

beforeEach(() => jest.clearAllMocks());

test('rechaza una inscripción duplicada', async () => {
  http.get.mockResolvedValueOnce({ data: [{ id: 1 }] });
  await expect(inscribir(2, 1)).rejects.toThrow('ya está inscrito');
  expect(http.post).not.toHaveBeenCalled();
});

test('rechaza la inscripción cuando el cupo está lleno', async () => {
  http.get
    .mockResolvedValueOnce({ data: [] })
    .mockResolvedValueOnce({ data: { id: 2, cupo: 1 } })
    .mockResolvedValueOnce({ data: [{ id: 9 }] });
  await expect(inscribir(2, 1)).rejects.toThrow('cupo disponible');
  expect(http.post).not.toHaveBeenCalled();
});

test('registra la inscripción cuando hay cupo y no hay duplicados', async () => {
  http.get
    .mockResolvedValueOnce({ data: [] })
    .mockResolvedValueOnce({ data: { id: 2, cupo: '5' } })
    .mockResolvedValueOnce({ data: [] });
  http.post.mockResolvedValueOnce({ data: { id: 5 } });

  const resultado = await inscribir(2, 1);

  expect(http.post).toHaveBeenCalledWith('/inscripciones', { eventoId: 2, participanteId: 1 });
  expect(resultado).toEqual({ id: 5 });
});
