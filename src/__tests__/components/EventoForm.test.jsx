import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventoForm from '../../components/eventos/EventoForm';

describe('EventoForm', () => {
  test('muestra errores de validación al enviar vacío', async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(<EventoForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /Registrar evento/i }));

    expect(screen.getByText(/El título es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/El tipo de evento es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/La fecha es obligatoria/i)).toBeInTheDocument();
    expect(screen.getByText(/La hora es obligatoria/i)).toBeInTheDocument();
    expect(screen.getByText(/El lugar es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/El cupo es obligatorio/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('llama a onSubmit cuando los datos son válidos', async () => {
    const user = userEvent.setup({ delay: null });
    const onSubmit = jest.fn();

    render(<EventoForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/Título del evento/i), 'Seminario de Ciberseguridad');
    await user.selectOptions(screen.getByLabelText(/Tipo/i), 'seminario');
    await user.type(screen.getByLabelText(/Fecha/i), '2099-06-15');
    await user.type(screen.getByLabelText(/Hora/i), '16:00');
    await user.type(screen.getByLabelText(/Lugar/i), 'Sala Magna');
    await user.type(screen.getByLabelText(/Cupo máximo/i), '45');
    await user.type(screen.getByLabelText(/Descripción/i), 'Buenas prácticas.');

    await user.click(screen.getByRole('button', { name: /Registrar evento/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        titulo: 'Seminario de Ciberseguridad',
        tipo: 'seminario',
        fecha: '2099-06-15',
        hora: '16:00',
        lugar: 'Sala Magna',
        cupo: '45',
      })
    );
  });
});
