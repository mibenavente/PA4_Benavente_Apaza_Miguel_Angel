import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import EventoCard from '../../components/eventos/EventoCard';

describe('EventoCard', () => {
  const evento = {
    id: 1,
    titulo: 'Conferencia de Robótica',
    tipo: 'conferencia',
    fecha: '2026-12-28',
    hora: '11:00',
    lugar: 'Auditorio Central',
    cupo: 50,
    inscritosCount: 12,
  };

  test('muestra título, tipo y cupos disponibles', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <EventoCard evento={evento} onEliminar={jest.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText('Conferencia de Robótica')).toBeInTheDocument();
    expect(screen.getByText('Conferencia')).toBeInTheDocument();
    expect(screen.getByText(/Cupos disponibles:/i)).toHaveTextContent('38 / 50');
    expect(screen.getByText(/Auditorio Central/)).toBeInTheDocument();
  });

  test('llama a onEliminar al presionar el botón Eliminar', async () => {
    const user = userEvent.setup({ delay: null });
    const onEliminar = jest.fn();

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <EventoCard evento={evento} onEliminar={onEliminar} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Eliminar/i }));
    expect(onEliminar).toHaveBeenCalledWith(evento);
  });
});
