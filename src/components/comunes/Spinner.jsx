export default function Spinner({ mensaje = 'Cargando...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5" role="status">
      <div
        className="spinner-border"
        style={{ color: 'var(--accent)', width: '2.5rem', height: '2.5rem' }}
        aria-hidden="true"
      />
      <span className="mt-3 text-muted-vintage">{mensaje}</span>
    </div>
  );
}
