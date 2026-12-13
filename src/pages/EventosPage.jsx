import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useEventos from '../hooks/useEventos';
import { eliminarEvento } from '../api/eventosService';
import EventCard from '../components/EventCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import AlertMessage from '../components/AlertMessage';
import EmptyState from '../components/EmptyState';

export default function EventosPage() {
  const [q, setQ] = useState('');
  const [tipo, setTipo] = useState('');
  const [aviso, setAviso] = useState(null);
  const { eventos, cargando, error, recargar } = useEventos({ q, tipo });
  const navigate = useNavigate();

  const eliminar = async (evento) => {
    if (!window.confirm(`¿Eliminar el evento "${evento.titulo}"?`)) return;
    try {
      await eliminarEvento(evento.id);
      setAviso({ clase: 'success', texto: 'Evento eliminado correctamente.' });
      recargar();
    } catch (err) {
      setAviso({ clase: 'danger', texto: err.message });
    }
  };

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <h1 className="h3 mb-0">Eventos académicos</h1>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/eventos/nuevo')}>
          Nuevo evento
        </button>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-8">
          <SearchBar valor={q} onChange={setQ} />
        </div>
        <div className="col-md-4">
          <select aria-label="Filtrar por tipo" className="form-select" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="">Todos los tipos</option>
            <option value="conferencia">Conferencias</option>
            <option value="taller">Talleres</option>
            <option value="seminario">Seminarios</option>
          </select>
        </div>
      </div>

      <AlertMessage clase={aviso?.clase} texto={aviso?.texto} />
      <AlertMessage clase="danger" texto={error} />

      {cargando ? (
        <Loader />
      ) : eventos.length === 0 && !error ? (
        <EmptyState mensaje="No hay eventos que coincidan con la búsqueda." />
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {eventos.map((ev) => (
            <div className="col" key={ev.id}>
              <EventCard
                evento={ev}
                onEditar={(e) => navigate(`/eventos/${e.id}/editar`)}
                onVerInscritos={(e) => navigate(`/inscritos?eventoId=${e.id}`)}
                onEliminar={eliminar}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
