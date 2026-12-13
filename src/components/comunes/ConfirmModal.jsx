export default function ConfirmModal({
  visible = false,
  titulo = 'Confirmar acción',
  mensaje,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  procesando = false,
  onConfirm,
  onCancel,
}) {
  if (!visible) return null;

  return (
    <div
      className="modal d-block modal-vintage-backdrop"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmModalTitle"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content modal-vintage-content">
          <div className="modal-header">
            <h5 className="modal-title" id="confirmModalTitle">
              {titulo}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Cerrar"
              onClick={onCancel}
              disabled={procesando}
            />
          </div>
          <div className="modal-body">
            <p className="mb-0">{mensaje}</p>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-miguni-secondary"
              onClick={onCancel}
              disabled={procesando}
            >
              {textoCancelar}
            </button>
            <button
              type="button"
              className="btn btn-miguni-primary"
              onClick={onConfirm}
              disabled={procesando}
            >
              {procesando ? 'Procesando...' : textoConfirmar}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
