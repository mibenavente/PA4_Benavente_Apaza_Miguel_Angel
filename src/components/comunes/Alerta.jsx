const CLASES_TIPO = {
  success: 'alerta-vintage-success',
  danger: 'alerta-vintage-danger',
  warning: 'alerta-vintage-warning',
  info: 'alerta-vintage-info',
};

export default function Alerta({ tipo = 'info', mensaje, onRetry, onClose }) {
  if (!mensaje) return null;

  const claseAlerta = CLASES_TIPO[tipo] || CLASES_TIPO.info;

  return (
    <div
      className={`alert ${claseAlerta} d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4`}
      role="alert"
    >
      <span>{mensaje}</span>
      <div className="d-flex gap-2">
        {onRetry && (
          <button
            type="button"
            className="btn btn-sm btn-miguni-primary"
            onClick={onRetry}
          >
            Reintentar
          </button>
        )}
        {onClose && (
          <button
            type="button"
            className="btn btn-sm btn-miguni-outline"
            onClick={onClose}
            aria-label="Cerrar alerta"
          >
            Cerrar
          </button>
        )}
      </div>
    </div>
  );
}
