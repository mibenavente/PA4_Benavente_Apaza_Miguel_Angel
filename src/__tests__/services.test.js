import api from '../api/axiosConfig';
import {
  actualizarEvento,
  crearEvento,
  eliminarEvento,
  listarEventos,
  obtenerEvento,
} from '../services/eventosService';
import {
  crearParticipante,
  listarParticipantes,
} from '../services/participantesService';
import {
  cancelarInscripcion,
  inscribirParticipante,
  listarInscripcionesPorEvento,
} from '../services/inscripcionesService';

jest.mock('../api/axiosConfig', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

describe('Servicios REST (Axios mockeado)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('eventosService', () => {
    test('listarEventos llama a GET /eventos con los parámetros de filtro', async () => {
      api.get.mockResolvedValue({ data: [] });

      await listarEventos({
        titulo: 'React',
        tipo: 'taller',
        fechaDesde: '2026-12-01',
        fechaHasta: '2026-12-31',
      });

      expect(api.get).toHaveBeenCalledWith('/eventos', {
        params: {
          titulo_like: 'React',
          tipo: 'taller',
          fecha_gte: '2026-12-01',
          fecha_lte: '2026-12-31',
        },
      });
    });

    test('obtenerEvento llama a GET /eventos/:id', async () => {
      api.get.mockResolvedValue({ data: { id: 3, titulo: 'Seminario' } });
      const evento = await obtenerEvento(3);
      expect(api.get).toHaveBeenCalledWith('/eventos/3');
      expect(evento.id).toBe(3);
    });

    test('crearEvento llama a POST /eventos con inscritosCount inicializado en 0', async () => {
      api.post.mockResolvedValue({ data: { id: 10 } });
      await crearEvento({
        titulo: 'Nuevo Taller',
        tipo: 'taller',
        fecha: '2099-01-10',
        hora: '10:00',
        lugar: 'Aula 101',
        descripcion: '',
        cupo: '20',
      });
      expect(api.post).toHaveBeenCalledWith('/eventos', {
        titulo: 'Nuevo Taller',
        tipo: 'taller',
        fecha: '2099-01-10',
        hora: '10:00',
        lugar: 'Aula 101',
        descripcion: '',
        cupo: 20,
        inscritosCount: 0,
      });
    });

    test('actualizarEvento llama a PUT /eventos/:id', async () => {
      api.put.mockResolvedValue({ data: { id: 2 } });
      await actualizarEvento(2, {
        titulo: 'Editado',
        tipo: 'conferencia',
        fecha: '2099-02-01',
        hora: '11:00',
        lugar: 'Auditorio',
        descripcion: 'Desc',
        cupo: '50',
        inscritosCount: 3,
      });
      expect(api.put).toHaveBeenCalledWith('/eventos/2', expect.objectContaining({
        titulo: 'Editado',
        cupo: 50,
        inscritosCount: 3,
      }));
    });

    test('eliminarEvento elimina primero sus inscripciones y luego el evento', async () => {
      api.get.mockResolvedValue({ data: [{ id: 11 }, { id: 12 }] });
      api.delete.mockResolvedValue({});

      await eliminarEvento(4);

      expect(api.get).toHaveBeenCalledWith('/inscripciones', { params: { eventoId: 4 } });
      expect(api.delete).toHaveBeenCalledWith('/inscripciones/11');
      expect(api.delete).toHaveBeenCalledWith('/inscripciones/12');
      expect(api.delete).toHaveBeenCalledWith('/eventos/4');
    });
  });

  describe('participantesService', () => {
    test('listarParticipantes llama a GET /participantes', async () => {
      api.get.mockResolvedValue({ data: [{ id: 1 }] });
      const res = await listarParticipantes();
      expect(api.get).toHaveBeenCalledWith('/participantes');
      expect(res).toHaveLength(1);
    });

    test('crearParticipante lanza error si el email ya existe', async () => {
      api.get.mockResolvedValue({
        data: [{ id: 1, email: 'ana@continental.edu.pe' }],
      });

      await expect(
        crearParticipante({
          nombre: 'Ana 2',
          email: 'ANA@continental.edu.pe',
          tipo: 'estudiante',
        })
      ).rejects.toThrow('Ya existe un participante con ese email');

      expect(api.post).not.toHaveBeenCalled();
    });

    test('crearParticipante registra un participante nuevo vía POST /participantes', async () => {
      api.get.mockResolvedValue({ data: [] });
      api.post.mockResolvedValue({ data: { id: 5, nombre: 'Pedro' } });

      const creado = await crearParticipante({
        nombre: 'Pedro',
        email: 'pedro@continental.edu.pe',
        tipo: 'docente',
      });

      expect(api.post).toHaveBeenCalledWith('/participantes', {
        nombre: 'Pedro',
        email: 'pedro@continental.edu.pe',
        tipo: 'docente',
      });
      expect(creado.id).toBe(5);
    });
  });

  describe('inscripcionesService', () => {
    test('listarInscripcionesPorEvento llama a GET /inscripciones con eventoId', async () => {
      api.get.mockResolvedValue({ data: [] });
      await listarInscripcionesPorEvento(7);
      expect(api.get).toHaveBeenCalledWith('/inscripciones', { params: { eventoId: 7 } });
    });

    test('inscribirParticipante crea la inscripción e incrementa inscritosCount', async () => {
      api.get
        .mockResolvedValueOnce({ data: { id: 1, cupo: 10, inscritosCount: 2 } })
        .mockResolvedValueOnce({ data: [] });
      api.post.mockResolvedValue({ data: { id: 99, eventoId: 1, participanteId: 3 } });
      api.patch.mockResolvedValue({ data: {} });

      const res = await inscribirParticipante({ eventoId: 1, participanteId: 3 });

      expect(api.post).toHaveBeenCalledWith(
        '/inscripciones',
        expect.objectContaining({ eventoId: 1, participanteId: 3 })
      );
      expect(api.patch).toHaveBeenCalledWith('/eventos/1', { inscritosCount: 3 });
      expect(res.id).toBe(99);
    });

    test('inscribirParticipante rechaza inscripción duplicada', async () => {
      api.get
        .mockResolvedValueOnce({ data: { id: 1, cupo: 10, inscritosCount: 1 } })
        .mockResolvedValueOnce({ data: [{ id: 5, eventoId: 1, participanteId: 3 }] });

      await expect(
        inscribirParticipante({ eventoId: 1, participanteId: 3 })
      ).rejects.toThrow('Este participante ya está inscrito en el evento');
    });

    test('inscribirParticipante rechaza cuando el cupo está lleno', async () => {
      api.get
        .mockResolvedValueOnce({ data: { id: 4, cupo: 2, inscritosCount: 2 } })
        .mockResolvedValueOnce({ data: [{ id: 1, participanteId: 1 }, { id: 2, participanteId: 2 }] });

      await expect(
        inscribirParticipante({ eventoId: 4, participanteId: 3 })
      ).rejects.toThrow('El evento no tiene cupos disponibles');
    });

    test('cancelarInscripcion elimina la inscripción y decrementa inscritosCount', async () => {
      api.delete.mockResolvedValue({});
      api.get.mockResolvedValueOnce({ data: { id: 4, cupo: 2, inscritosCount: 2 } });
      api.patch.mockResolvedValue({});

      await cancelarInscripcion({ inscripcionId: 1, eventoId: 4 });

      expect(api.delete).toHaveBeenCalledWith('/inscripciones/1');
      expect(api.patch).toHaveBeenCalledWith('/eventos/4', { inscritosCount: 1 });
    });
  });
});
