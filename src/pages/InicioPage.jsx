import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useEventos } from '../hooks/useEventos';
import { eliminarEvento } from '../services/eventosService';
import EventoFiltros from '../components/eventos/EventoFiltros';
import EventoCard from '../components/eventos/EventoCard';
import Spinner from '../components/comunes/Spinner';
import Alerta from '../components/comunes/Alerta';
import ConfirmModal from '../components/comunes/ConfirmModal';

export default function InicioPage() {
  const location = useLocation();
  const {
    eventos,
    filtros,
    setFiltros,
    limpiarFiltros,
    cargando,
    error,
    recargar,
  } = useEventos();

  const [alerta, setAlerta] = useState(location.state?.alerta || null);
  const [eventoAEliminar, setEventoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  useEffect(() => {
    if (location.state?.alerta) {
      setAlerta(location.state.alerta);
    }
  }, [location.state]);

  const confirmarEliminacion = async () => {
    if (!eventoAEliminar) return;
    setEliminando(true);
    try {
      await eliminarEvento(eventoAEliminar.id);
      setAlerta({
        tipo: 'success',
        mensaje: `El evento "${eventoAEliminar.titulo}" fue eliminado correctamente.`,
      });
      setEventoAEliminar(null);
      await recargar();
    } catch (err) {
      setAlerta({
        tipo: 'danger',
        mensaje: err.message || 'No se pudo eliminar el evento.',
      });
      setEventoAEliminar(null);
    } finally {
      setEliminando(false);
    }
  };

  return (
    <section>
      <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h2 mb-1">Eventos Universitarios</h1>
          <p className="mb-0 text-muted-vintage">
            Explora conferencias, talleres y seminarios disponibles en el campus.
          </p>
        </div>
        <Link to="/eventos/nuevo" className="btn btn-miguni-primary">
          + Nuevo evento
        </Link>
      </header>

      <EventoFiltros
        filtros={filtros}
        onChange={setFiltros}
        onLimpiar={limpiarFiltros}
      />

      {alerta && (
        <Alerta
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}

      {error && (
        <Alerta
          tipo="danger"
          mensaje={error}
          onRetry={recargar}
        />
      )}

      {cargando ? (
        <Spinner mensaje="Cargando eventos..." />
      ) : !error && eventos.length === 0 ? (
        <div className="panel-vintage text-center py-5">
          <h2 className="h4 mb-2">No se encontraron eventos</h2>
          <p className="text-muted-vintage mb-4">
            No hay eventos que coincidan con los criterios seleccionados o aún no se ha registrado ninguno.
          </p>
          <Link to="/eventos/nuevo" className="btn btn-miguni-primary">
            Crear primer evento
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {eventos.map((evento) => (
            <div key={evento.id} className="col-12 col-md-6 col-lg-4">
              <EventoCard
                evento={evento}
                onEliminar={(ev) => setEventoAEliminar(ev)}
              />
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        visible={Boolean(eventoAEliminar)}
        titulo="Eliminar evento"
        mensaje={
          eventoAEliminar
            ? `¿Estás seguro de eliminar el evento "${eventoAEliminar.titulo}"? También se eliminarán sus inscripciones asociadas.`
            : ''
        }
        textoConfirmar="Sí, eliminar"
        procesando={eliminando}
        onConfirm={confirmarEliminacion}
        onCancel={() => setEventoAEliminar(null)}
      />
    </section>
  );
}
