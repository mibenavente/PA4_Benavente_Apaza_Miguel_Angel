import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ParticipantesPage from '../../pages/ParticipantesPage';
import * as participantesService from '../../services/participantesService';

jest.mock('../../services/participantesService');

describe('ParticipantesPage (Integración)', () => {
  const participantesIniciales = [
    {
      id: 1,
      nombre: 'Valeria Mendoza',
      email: 'valeria@continental.edu.pe',
      tipo: 'estudiante',
    },
  ];

  const nuevoParticipante = {
    id: 5,
    nombre: 'Sofía Huarcaya',
    email: 'sofia.huarcaya@continental.edu.pe',
    tipo: 'estudiante',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('lista los participantes y registra uno nuevo', async () => {
    const user = userEvent.setup({ delay: null });
    participantesService.listarParticipantes
      .mockResolvedValueOnce(participantesIniciales)
      .mockResolvedValueOnce([...participantesIniciales, nuevoParticipante]);
    participantesService.crearParticipante.mockResolvedValue(nuevoParticipante);

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ParticipantesPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Valeria Mendoza')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Nombre completo/i), nuevoParticipante.nombre);
    await user.type(screen.getByLabelText(/Correo electrónico/i), nuevoParticipante.email);
    await user.selectOptions(screen.getByLabelText(/Rol universitario/i), 'estudiante');
    await user.click(screen.getByRole('button', { name: /Registrar participante/i }));

    await waitFor(() => {
      expect(participantesService.crearParticipante).toHaveBeenCalledWith({
        nombre: nuevoParticipante.nombre,
        email: nuevoParticipante.email,
        tipo: 'estudiante',
      });
      expect(screen.getByText('Participante registrado correctamente.')).toBeInTheDocument();
      expect(screen.getByText('Sofía Huarcaya')).toBeInTheDocument();
    });
  });

  test('muestra el error cuando el email ya existe', async () => {
    const user = userEvent.setup({ delay: null });
    participantesService.listarParticipantes.mockResolvedValue(participantesIniciales);
    participantesService.crearParticipante.mockRejectedValue(
      new Error('Ya existe un participante con ese email')
    );

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ParticipantesPage />
      </MemoryRouter>
    );

    await screen.findByText('Valeria Mendoza');
    await user.type(screen.getByLabelText(/Nombre completo/i), 'Valeria Duplicada');
    await user.type(
      screen.getByLabelText(/Correo electrónico/i),
      'valeria@continental.edu.pe'
    );
    await user.click(screen.getByRole('button', { name: /Registrar participante/i }));

    expect(
      await screen.findByText('Ya existe un participante con ese email')
    ).toBeInTheDocument();
  });

  test('muestra el error de carga y permite reintentar', async () => {
    const user = userEvent.setup({ delay: null });
    participantesService.listarParticipantes
      .mockRejectedValueOnce(new Error('Error del servidor'))
      .mockResolvedValueOnce(participantesIniciales);

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ParticipantesPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Error del servidor')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reintentar/i }));

    expect(await screen.findByText('Valeria Mendoza')).toBeInTheDocument();
  });
});
