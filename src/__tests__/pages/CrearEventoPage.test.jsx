import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CrearEventoPage from '../../pages/CrearEventoPage';
import * as eventosService from '../../services/eventosService';

jest.mock('../../services/eventosService');

describe('CrearEventoPage (Integración)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  function renderCrear() {
    return render(
      <MemoryRouter
        initialEntries={['/eventos/nuevo']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/eventos/nuevo" element={<CrearEventoPage />} />
          <Route path="/" element={<div>Inicio Miguni</div>} />
        </Routes>
      </MemoryRouter>
    );
  }

  async function completarFormulario(user) {
    await user.type(screen.getByLabelText(/Título del evento/i), 'Taller Pruebas');
    await user.selectOptions(screen.getByLabelText(/Tipo/i), 'taller');
    await user.type(screen.getByLabelText(/Fecha/i), '2099-07-01');
    await user.type(screen.getByLabelText(/Hora/i), '09:00');
    await user.type(screen.getByLabelText(/Lugar/i), 'Laboratorio 1');
    await user.type(screen.getByLabelText(/Cupo máximo/i), '20');
  }

  test('crea un evento y redirige a la página de inicio', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.crearEvento.mockResolvedValue({ id: 10, titulo: 'Taller Pruebas' });

    renderCrear();
    await completarFormulario(user);
    await user.click(screen.getByRole('button', { name: /Registrar evento/i }));

    await waitFor(() => {
      expect(eventosService.crearEvento).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Inicio Miguni')).toBeInTheDocument();
    });
  });

  test('muestra el error cuando falla el registro', async () => {
    const user = userEvent.setup({ delay: null });
    eventosService.crearEvento.mockRejectedValue(new Error('Error del servidor'));

    renderCrear();
    await completarFormulario(user);
    await user.click(screen.getByRole('button', { name: /Registrar evento/i }));

    expect(await screen.findByText('Error del servidor')).toBeInTheDocument();
  });
});
