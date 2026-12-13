import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import EditarEventoPage from '../../pages/EditarEventoPage';
import * as eventosService from '../../services/eventosService';

jest.mock('../../services/eventosService');

describe('EditarEventoPage (Integración)', () => {
  const evento = {
    id: 5,
    titulo: 'Seminario de Pruebas Software',
    tipo: 'seminario',
    fecha: '2099-07-01',
    hora: '18:00',
    lugar: 'Aula Magna 301',
    descripcion: 'Sesión práctica.',
    cupo: 35,
    inscritosCount: 2,
  };

  function renderEditar() {
    return render(
      <MemoryRouter
        initialEntries={['/eventos/5/editar']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/eventos/:id/editar" element={<EditarEventoPage />} />
          <Route path="/" element={<div>Inicio Miguni</div>} />
        </Routes>
      </MemoryRouter>
    );
  }

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('precarga el formulario, actualiza el evento y redirige al detalle', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.obtenerEvento.mockResolvedValue(evento);
    eventosService.actualizarEvento.mockResolvedValue({ ...evento, titulo: 'Seminario Editado' });

    renderEditar();

    expect(await screen.findByDisplayValue(evento.titulo)).toBeInTheDocument();
    expect(screen.getByDisplayValue('35')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Aula Magna 301')).toBeInTheDocument();

    const titulo = screen.getByLabelText(/Título del evento/i);
    await user.clear(titulo);
    await user.type(titulo, 'Seminario Editado');

    const cupo = screen.getByLabelText(/Cupo máximo/i);
    await user.clear(cupo);
    await user.type(cupo, '40');

    await user.click(screen.getByRole('button', { name: /Guardar cambios/i }));

    await waitFor(() => {
      expect(eventosService.actualizarEvento).toHaveBeenCalledWith(
        '5',
        expect.objectContaining({
          titulo: 'Seminario Editado',
          cupo: '40',
          inscritosCount: 2,
        })
      );
      expect(screen.getByText('Inicio Miguni')).toBeInTheDocument();
    });
  });

  test('muestra el error de carga y permite reintentar', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.obtenerEvento
      .mockRejectedValueOnce(new Error('Recurso no encontrado'))
      .mockResolvedValueOnce(evento);

    renderEditar();

    expect(await screen.findByText('Recurso no encontrado')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reintentar/i }));

    expect(await screen.findByDisplayValue(evento.titulo)).toBeInTheDocument();
  });

  test('muestra el error al guardar los cambios', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.obtenerEvento.mockResolvedValue(evento);
    eventosService.actualizarEvento.mockRejectedValue(new Error('Error del servidor'));

    renderEditar();

    await screen.findByDisplayValue(evento.titulo);
    await user.click(screen.getByRole('button', { name: /Guardar cambios/i }));

    expect(await screen.findByText('Error del servidor')).toBeInTheDocument();
  });
});
