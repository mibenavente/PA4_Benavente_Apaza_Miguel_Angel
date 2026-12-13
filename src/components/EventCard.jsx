const ETIQUETAS = { conferencia: 'Conferencia', taller: 'Taller', seminario: 'Seminario' };

// Componente reutilizable: recibe los datos por props y comunica
// las acciones del usuario mediante funciones callback.
export default function EventCard({ evento, onEditar, onEliminar, onVerInscritos }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <span className="badge bg-primary align-self-start mb-2">
          {ETIQUETAS[evento.tipo] ?? evento.tipo}
        </span>
        <h2 className="h5 card-title">{evento.titulo}</h2>
        <p className="card-text small text-muted mb-1">Fecha: {evento.fecha}</p>
        <p className="card-text small text-muted mb-1">Lugar: {evento.lugar}</p>
        <p className="card-text small mb-3">Cupo: {evento.cupo}</p>
        <div className="mt-auto d-flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onEditar(evento)}>
            Editar
          </button>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => onVerInscritos(evento)}>
            Inscritos
          </button>
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onEliminar(evento)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
