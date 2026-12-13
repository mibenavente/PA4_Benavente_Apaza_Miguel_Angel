export default function ListaInscritos({
  inscritos = [],
  onCancelar,
  procesando = false,
}) {
  return (
    <section className="panel-vintage" aria-label="Participantes inscritos">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="h5 mb-0">Inscritos ({inscritos.length})</h3>
      </div>

      {inscritos.length === 0 ? (
        <p className="mb-0 text-muted-vintage">
          No hay participantes inscritos en este evento todavía.
        </p>
      ) : (
        <div className="list-group list-group-flush">
          {inscritos.map((item) => (
            <div
              key={item.id}
              className="list-group-item bg-transparent text-light px-0 py-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="fw-semibold" style={{ color: 'var(--text-primary)' }}>
                  {item.participante?.nombre || `Participante #${item.participanteId}`}
                </div>
                <div className="small text-muted-vintage">
                  {item.participante?.email || 'Sin correo'} ·{' '}
                  <span className="text-capitalize">
                    {item.participante?.tipo || 'participante'}
                  </span>{' '}
                  · Inscrito el {item.fecha}
                </div>
              </div>

              {onCancelar && (
                <button
                  type="button"
                  className="btn btn-sm btn-miguni-outline"
                  onClick={() => onCancelar(item)}
                  disabled={procesando}
                >
                  Cancelar inscripción
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
