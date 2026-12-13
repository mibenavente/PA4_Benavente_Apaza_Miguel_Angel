import { Link } from 'react-router-dom';
import { calcularCuposDisponibles } from '../../utils/validaciones';

const BADGES_TIPO = {
  conferencia: 'badge-tipo-conferencia',
  taller: 'badge-tipo-taller',
  seminario: 'badge-tipo-seminario',
};

const ETIQUETAS_TIPO = {
  conferencia: 'Conferencia',
  taller: 'Taller',
  seminario: 'Seminario',
};

export default function EventoCard({ evento, onEliminar }) {
  const disponibles = calcularCuposDisponibles(evento);
  const claseBadge = BADGES_TIPO[evento.tipo] || 'badge-tipo-conferencia';
  const etiquetaTipo = ETIQUETAS_TIPO[evento.tipo] || evento.tipo;

  return (
    <article className="card card-vintage card-vintage-hover h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <span className={`badge ${claseBadge}`}>{etiquetaTipo}</span>
          <span className="small text-muted-vintage">
            Cupos disponibles: <strong>{disponibles}</strong> / {evento.cupo}
          </span>
        </div>

        <h3 className="h5 card-title mb-3">{evento.titulo}</h3>

        <ul className="list-unstyled small mb-4 flex-grow-1">
          <li className="mb-1">
            <strong>Fecha:</strong> {evento.fecha}
          </li>
          <li className="mb-1">
            <strong>Hora:</strong> {evento.hora}
          </li>
          <li>
            <strong>Lugar:</strong> {evento.lugar}
          </li>
        </ul>

        <div className="d-flex flex-wrap gap-2 mt-auto pt-2 border-top" style={{ borderColor: 'var(--border)' }}>
          <Link
            to={`/eventos/${evento.id}`}
            className="btn btn-sm btn-miguni-primary flex-grow-1"
          >
            Ver detalle
          </Link>
          <Link
            to={`/eventos/${evento.id}/editar`}
            className="btn btn-sm btn-miguni-secondary"
          >
            Editar
          </Link>
          {onEliminar && (
            <button
              type="button"
              className="btn btn-sm btn-miguni-outline"
              onClick={() => onEliminar(evento)}
            >
              Eliminar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
