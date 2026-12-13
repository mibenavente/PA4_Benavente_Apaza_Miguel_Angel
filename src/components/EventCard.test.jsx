import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventCard from './EventCard';

const evento = { id: 2, titulo: 'Taller de React', tipo: 'taller', fecha: '2026-12-22', lugar: 'Laboratorio 3', cupo: 25 };

test('muestra los datos principales del evento', () => {
  render(<EventCard evento={evento} onEditar={jest.fn()} onEliminar={jest.fn()} onVerInscritos={jest.fn()} />);
  expect(screen.getByText('Taller de React')).toBeInTheDocument();
  expect(screen.getByText('Taller')).toBeInTheDocument();
  expect(screen.getByText('Lugar: Laboratorio 3')).toBeInTheDocument();
});

test('ejecuta los callbacks al pulsar cada acción', async () => {
  const user = userEvent.setup();
  const onEditar = jest.fn();
  const onEliminar = jest.fn();
  const onVerInscritos = jest.fn();
  render(<EventCard evento={evento} onEditar={onEditar} onEliminar={onEliminar} onVerInscritos={onVerInscritos} />);

  await user.click(screen.getByRole('button', { name: 'Editar' }));
  await user.click(screen.getByRole('button', { name: 'Inscritos' }));
  await user.click(screen.getByRole('button', { name: 'Eliminar' }));

  expect(onEditar).toHaveBeenCalledWith(evento);
  expect(onVerInscritos).toHaveBeenCalledWith(evento);
  expect(onEliminar).toHaveBeenCalledWith(evento);
});
