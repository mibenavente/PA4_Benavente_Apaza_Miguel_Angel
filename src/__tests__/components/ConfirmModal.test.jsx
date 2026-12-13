import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ConfirmModal from '../../components/comunes/ConfirmModal';

describe('ConfirmModal', () => {
  test('llama a onConfirm al confirmar y no al cancelar', async () => {
    const user = userEvent.setup();
    const onConfirm = jest.fn();
    const onCancel = jest.fn();

    render(
      <ConfirmModal
        visible
        titulo="Eliminar evento"
        mensaje="¿Confirmas la eliminación?"
        textoConfirmar="Sí, eliminar"
        textoCancelar="Cancelar"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );

    await user.click(screen.getByRole('button', { name: /Sí, eliminar/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /Cancelar/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  test('no se renderiza cuando visible es false', () => {
    render(
      <ConfirmModal
        visible={false}
        mensaje="Oculto"
        onConfirm={jest.fn()}
        onCancel={jest.fn()}
      />
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
