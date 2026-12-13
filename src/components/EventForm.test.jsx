import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventForm from './EventForm';

const VACIO = { titulo: '', tipo: 'conferencia', fecha: '', lugar: '', cupo: '', descripcion: '' };

test('muestra errores y no guarda un formulario vacío', async () => {
  const user = userEvent.setup();
  const onGuardar = jest.fn();
  render(<EventForm inicial={VACIO} onGuardar={onGuardar} onCancelar={jest.fn()} />);

  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(await screen.findByText('El título es obligatorio.')).toBeInTheDocument();
  expect(onGuardar).not.toHaveBeenCalled();
});

test('envía los datos válidos con el cupo convertido a número', async () => {
  const user = userEvent.setup();
  const onGuardar = jest.fn().mockResolvedValue();
  render(<EventForm inicial={VACIO} onGuardar={onGuardar} onCancelar={jest.fn()} />);

  await user.type(screen.getByLabelText('Título'), 'Seminario de Calidad');
  await user.type(screen.getByLabelText('Lugar'), 'Aula 204');
  fireEvent.change(screen.getByLabelText('Fecha'), { target: { value: '2027-01-10' } });
  await user.type(screen.getByLabelText('Cupo'), '30');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({ titulo: 'Seminario de Calidad', cupo: 30 }));
});
