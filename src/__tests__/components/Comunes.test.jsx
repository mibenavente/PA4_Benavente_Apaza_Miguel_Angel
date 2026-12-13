import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Alerta from '../../components/comunes/Alerta';
import Spinner from '../../components/comunes/Spinner';
import ListaInscritos from '../../components/inscripciones/ListaInscritos';
import EventoFiltros from '../../components/eventos/EventoFiltros';

describe('Componentes comunes', () => {
  test('Alerta muestra el mensaje y ejecuta las acciones de reintento y cierre', async () => {
    const user = userEvent.setup();
    const onRetry = jest.fn();
    const onClose = jest.fn();

    render(
      <Alerta
        tipo="danger"
        mensaje="Error del servidor"
        onRetry={onRetry}
        onClose={onClose}
      />
    );

    expect(screen.getByText('Error del servidor')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reintentar/i }));
    await user.click(screen.getByRole('button', { name: /Cerrar/i }));

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('Alerta no se renderiza sin mensaje', () => {
    const { container } = render(<Alerta mensaje="" />);
    expect(container).toBeEmptyDOMElement();
  });

  test('Spinner muestra el mensaje por defecto y el personalizado', () => {
    const { rerender } = render(<Spinner />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Cargando...')).toBeInTheDocument();

    rerender(<Spinner mensaje="Cargando eventos..." />);
    expect(screen.getByText('Cargando eventos...')).toBeInTheDocument();
  });
});

describe('ListaInscritos', () => {
  const inscrito = {
    id: 1,
    eventoId: 4,
    participanteId: 2,
    fecha: '2026-12-13',
    participante: {
      id: 2,
      nombre: 'Carlos Huamán',
      email: 'carlos@continental.edu.pe',
      tipo: 'estudiante',
    },
  };

  test('muestra los inscritos y solicita cancelar la inscripción', async () => {
    const user = userEvent.setup();
    const onCancelar = jest.fn();

    render(<ListaInscritos inscritos={[inscrito]} onCancelar={onCancelar} />);

    expect(screen.getByText('Carlos Huamán')).toBeInTheDocument();
    expect(screen.getByText(/carlos@continental.edu.pe/)).toBeInTheDocument();
    expect(screen.getByText('Inscritos (1)')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Cancelar inscripción/i }));
    expect(onCancelar).toHaveBeenCalledWith(inscrito);
  });

  test('muestra un mensaje cuando no hay inscritos', () => {
    render(<ListaInscritos inscritos={[]} />);
    expect(screen.getByText(/No hay participantes inscritos/i)).toBeInTheDocument();
  });
});

describe('EventoFiltros', () => {
  const filtrosIniciales = {
    titulo: '',
    tipo: '',
    fechaDesde: '',
    fechaHasta: '',
  };

  function FiltrosWrapper() {
    const [filtros, setFiltros] = useState(filtrosIniciales);
    return (
      <EventoFiltros
        filtros={filtros}
        onChange={setFiltros}
        onLimpiar={() => setFiltros(filtrosIniciales)}
      />
    );
  }

  test('actualiza los filtros y los limpia', async () => {
    const user = userEvent.setup();

    render(<FiltrosWrapper />);

    await user.type(screen.getByLabelText(/Buscar por título/i), 'React');
    await user.selectOptions(screen.getByLabelText(/Tipo de evento/i), 'taller');
    await user.type(screen.getByLabelText(/^Desde$/i), '2026-12-01');
    await user.type(screen.getByLabelText(/^Hasta$/i), '2026-12-31');

    expect(screen.getByLabelText(/Buscar por título/i)).toHaveValue('React');
    expect(screen.getByLabelText(/Tipo de evento/i)).toHaveValue('taller');
    expect(screen.getByLabelText(/^Desde$/i)).toHaveValue('2026-12-01');
    expect(screen.getByLabelText(/^Hasta$/i)).toHaveValue('2026-12-31');

    await user.click(screen.getByRole('button', { name: /Limpiar/i }));

    expect(screen.getByLabelText(/Buscar por título/i)).toHaveValue('');
    expect(screen.getByLabelText(/Tipo de evento/i)).toHaveValue('');
    expect(screen.getByLabelText(/^Desde$/i)).toHaveValue('');
    expect(screen.getByLabelText(/^Hasta$/i)).toHaveValue('');
  });
});
