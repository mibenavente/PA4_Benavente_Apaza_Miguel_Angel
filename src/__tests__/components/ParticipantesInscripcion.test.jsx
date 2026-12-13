import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ListaParticipantes from '../../components/participantes/ListaParticipantes';
import InscripcionForm from '../../components/inscripciones/InscripcionForm';

describe('ListaParticipantes e InscripcionForm', () => {
  const participantes = [
    { id: 1, nombre: 'Valeria Mendoza', email: 'valeria@continental.edu.pe', tipo: 'estudiante' },
    { id: 2, nombre: 'Dra. Lucía Paredes', email: 'lucia@continental.edu.pe', tipo: 'docente' },
  ];

  test('ListaParticipantes renderiza todos los participantes y su estado vacío', () => {
    const { rerender } = render(<ListaParticipantes participantes={participantes} />);

    expect(screen.getByText('Valeria Mendoza')).toBeInTheDocument();
    expect(screen.getByText('lucia@continental.edu.pe')).toBeInTheDocument();
    expect(screen.getByText('Estudiante')).toBeInTheDocument();
    expect(screen.getByText('Docente')).toBeInTheDocument();

    rerender(<ListaParticipantes participantes={[]} />);
    expect(screen.getByText(/Aún no hay participantes registrados/i)).toBeInTheDocument();
  });

  test('InscripcionForm permite seleccionar un participante y enviarlo', async () => {
    const user = userEvent.setup();
    const onInscribir = jest.fn().mockResolvedValue(true);

    render(<InscripcionForm participantes={participantes} onInscribir={onInscribir} />);

    await user.click(screen.getByRole('button', { name: /Inscribir participante/i }));
    expect(screen.getByText(/Selecciona un participante para inscribir/i)).toBeInTheDocument();
    expect(onInscribir).not.toHaveBeenCalled();

    await user.selectOptions(screen.getByLabelText(/Participante/i), '2');
    await user.click(screen.getByRole('button', { name: /Inscribir participante/i }));

    expect(onInscribir).toHaveBeenCalledWith('2');
  });
});
