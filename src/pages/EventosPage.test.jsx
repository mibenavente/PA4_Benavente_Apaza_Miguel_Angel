// Prueba de integración de la página: los servicios se simulan con una factoría
// para no depender del backend real.
jest.mock('../api/eventosService', () => ({
  listarEventos: jest.fn(),
  eliminarEvento: jest.fn(),
}));

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { listarEventos } from '../api/eventosService';
import EventosPage from './EventosPage';

const eventos = [
  { id: 1, titulo: 'Conferencia de IA', tipo: 'conferencia', fecha: '2026-12-20', lugar: 'Auditorio', cupo: 100 },
  { id: 2, titulo: 'Taller de React', tipo: 'taller', fecha: '2026-12-22', lugar: 'Lab 3', cupo: 25 },
];

const renderPagina = () => render(<MemoryRouter><EventosPage /></MemoryRouter>);

beforeEach(() => {
  jest.clearAllMocks();
  listarEventos.mockResolvedValue(eventos);
});

test('muestra la lista de eventos obtenida de la API', async () => {
  renderPagina();
  expect(await screen.findByText('Taller de React')).toBeInTheDocument();
  expect(screen.getByText('Conferencia de IA')).toBeInTheDocument();
});

test('envía el término de búsqueda al servicio', async () => {
  const user = userEvent.setup();
  renderPagina();
  await screen.findByText('Taller de React');

  await user.type(screen.getByLabelText('Buscar eventos'), 'React');

  expect(listarEventos).toHaveBeenLastCalledWith({ q: 'React', tipo: '' });
});

test('muestra un estado vacío cuando no hay resultados', async () => {
  listarEventos.mockResolvedValue([]);
  renderPagina();
  expect(await screen.findByText(/no hay eventos/i)).toBeInTheDocument();
});

test('muestra un mensaje de error cuando la API falla', async () => {
  listarEventos.mockRejectedValue(new Error('Error del servidor. Intente más tarde.'));
  renderPagina();
  expect(await screen.findByRole('alert')).toHaveTextContent('Error del servidor');
});
