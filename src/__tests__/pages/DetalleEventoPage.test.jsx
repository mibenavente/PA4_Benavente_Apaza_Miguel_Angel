import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DetalleEventoPage from '../../pages/DetalleEventoPage';
import * as eventosService from '../../services/eventosService';
import * as participantesService from '../../services/participantesService';
import * as inscripcionesService from '../../services/inscripcionesService';

jest.mock('../../services/eventosService');
jest.mock('../../services/participantesService');
jest.mock('../../services/inscripcionesService');

describe('DetalleEventoPage (Integración)', () => {
  const eventoBase = {
    id: 4,
    titulo: 'Taller Intensivo Cloud',
    tipo: 'taller',
    fecha: '2027-01-15',
    hora: '17:00',
    lugar: 'Lab 2',
    descripcion: 'Cupo limitado.',
    cupo: 2,
    inscritosCount: 1,
  };

  const participantesMock = [
    { id: 1, nombre: 'Valeria Mendoza', email: 'valeria@continental.edu.pe', tipo: 'estudiante' },
    { id: 2, nombre: 'Carlos Huamán', email: 'carlos@continental.edu.pe', tipo: 'estudiante' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    participantesService.listarParticipantes.mockResolvedValue(participantesMock);
    inscripcionesService.listarInscripcionesPorEvento.mockResolvedValue([
      { id: 1, eventoId: 4, participanteId: 1, fecha: '2026-12-12' },
    ]);
  });

  function renderDetalle() {
    return render(
      <MemoryRouter
        initialEntries={['/eventos/4']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/eventos/:id" element={<DetalleEventoPage />} />
        </Routes>
      </MemoryRouter>
    );
  }

  test('inscribe a un participante y actualiza la lista de inscritos', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.obtenerEvento
      .mockResolvedValueOnce(eventoBase)
      .mockResolvedValueOnce({ ...eventoBase, inscritosCount: 2 });

    inscripcionesService.listarInscripcionesPorEvento
      .mockResolvedValueOnce([{ id: 1, eventoId: 4, participanteId: 1, fecha: '2026-12-12' }])
      .mockResolvedValueOnce([
        { id: 1, eventoId: 4, participanteId: 1, fecha: '2026-12-12' },
        { id: 2, eventoId: 4, participanteId: 2, fecha: '2026-12-13' },
      ]);

    inscripcionesService.inscribirParticipante.mockResolvedValue({
      id: 2,
      eventoId: 4,
      participanteId: 2,
      fecha: '2026-12-13',
    });

    renderDetalle();

    expect(await screen.findByText('Taller Intensivo Cloud')).toBeInTheDocument();
    expect(screen.getByText('Valeria Mendoza')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/^Participante$/i), '2');
    await user.click(screen.getByRole('button', { name: /Inscribir participante/i }));

    await waitFor(() => {
      expect(inscripcionesService.inscribirParticipante).toHaveBeenCalledWith({
        eventoId: '4',
        participanteId: '2',
      });
      expect(screen.getByText(/Participante inscrito correctamente/i)).toBeInTheDocument();
      expect(screen.getByText('Carlos Huamán')).toBeInTheDocument();
    });
  });

  test('muestra error de inscripción duplicada', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.obtenerEvento.mockResolvedValue(eventoBase);
    inscripcionesService.inscribirParticipante.mockRejectedValue(
      new Error('Este participante ya está inscrito en el evento')
    );

    renderDetalle();

    expect(await screen.findByText('Taller Intensivo Cloud')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/^Participante$/i), '1');
    await user.click(screen.getByRole('button', { name: /Inscribir participante/i }));

    expect(
      await screen.findByText('Este participante ya está inscrito en el evento')
    ).toBeInTheDocument();
  });

  test('muestra error de cupo lleno', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.obtenerEvento.mockResolvedValue({
      ...eventoBase,
      inscritosCount: 2,
    });
    inscripcionesService.inscribirParticipante.mockRejectedValue(
      new Error('El evento no tiene cupos disponibles')
    );

    renderDetalle();

    expect(await screen.findByText('Taller Intensivo Cloud')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/^Participante$/i), '2');
    await user.click(screen.getByRole('button', { name: /Inscribir participante/i }));

    expect(
      await screen.findByText('El evento no tiene cupos disponibles')
    ).toBeInTheDocument();
  });
});
