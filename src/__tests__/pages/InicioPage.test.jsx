import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import InicioPage from '../../pages/InicioPage';
import * as eventosService from '../../services/eventosService';

jest.mock('../../services/eventosService');

describe('InicioPage (Integración)', () => {
  const eventosMock = [
    {
      id: 1,
      titulo: 'Conferencia de IA',
      tipo: 'conferencia',
      fecha: '2026-12-20',
      hora: '10:00',
      lugar: 'Auditorio A',
      cupo: 100,
      inscritosCount: 10,
    },
    {
      id: 2,
      titulo: 'Taller de React',
      tipo: 'taller',
      fecha: '2026-12-22',
      hora: '15:00',
      lugar: 'Lab 3',
      cupo: 25,
      inscritosCount: 5,
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('muestra eventos y filtra por tipo', async () => {
    const user = userEvent.setup();
    eventosService.listarEventos.mockImplementation(async (filtros = {}) => {
      if (filtros.tipo === 'taller') {
        return [eventosMock[1]];
      }
      return eventosMock;
    });

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <InicioPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Conferencia de IA')).toBeInTheDocument();
    expect(screen.getByText('Taller de React')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/Tipo de evento/i), 'taller');

    await waitFor(() => {
      expect(eventosService.listarEventos).toHaveBeenLastCalledWith(
        expect.objectContaining({ tipo: 'taller' })
      );
      expect(screen.queryByText('Conferencia de IA')).not.toBeInTheDocument();
      expect(screen.getByText('Taller de React')).toBeInTheDocument();
    });
  });

  test('elimina un evento después de confirmar el modal', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.listarEventos
      .mockResolvedValueOnce(eventosMock)
      .mockResolvedValueOnce([]);
    eventosService.eliminarEvento.mockResolvedValue({});

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <InicioPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Conferencia de IA')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /Eliminar/i })[0]);

    expect(await screen.findByText('Eliminar evento')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Sí, eliminar/i }));

    await waitFor(() => {
      expect(eventosService.eliminarEvento).toHaveBeenCalledWith(1);
      expect(screen.getByText(/fue eliminado correctamente/i)).toBeInTheDocument();
    });

    expect(await screen.findByText(/No se encontraron eventos/i)).toBeInTheDocument();
  });

  test('muestra el error de la API y permite reintentar', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.listarEventos
      .mockRejectedValueOnce(new Error('Error del servidor'))
      .mockResolvedValueOnce(eventosMock);

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <InicioPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Error del servidor')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reintentar/i }));

    expect(await screen.findByText('Conferencia de IA')).toBeInTheDocument();
  });

  test('envía la búsqueda por título y el rango de fechas', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.listarEventos.mockResolvedValue(eventosMock);

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <InicioPage />
      </MemoryRouter>
    );

    await screen.findByText('Conferencia de IA');

    await user.type(screen.getByLabelText(/Buscar por título/i), 'React');
    await user.type(screen.getByLabelText(/^Desde$/i), '2026-12-01');
    await user.type(screen.getByLabelText(/^Hasta$/i), '2026-12-31');

    await waitFor(() => {
      expect(eventosService.listarEventos).toHaveBeenLastCalledWith(
        expect.objectContaining({
          titulo: 'React',
          fechaDesde: '2026-12-01',
          fechaHasta: '2026-12-31',
        })
      );
    });
  });

  test('muestra mensaje y botón para crear el primer evento cuando la lista está vacía', async () => {
    eventosService.listarEventos.mockResolvedValue([]);

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <InicioPage />
      </MemoryRouter>
    );

    expect(await screen.findByText(/No se encontraron eventos/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Crear primer evento/i })
    ).toHaveAttribute('href', '/eventos/nuevo');
  });
});
