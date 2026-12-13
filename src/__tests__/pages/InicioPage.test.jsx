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
