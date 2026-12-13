import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="panel-vintage text-center py-5 mx-auto" style={{ maxWidth: '600px' }}>
      <h1 className="display-4 mb-2" style={{ color: 'var(--accent)' }}>
        404
      </h1>
      <h2 className="h4 mb-3">Página no encontrada</h2>
      <p className="text-muted-vintage mb-4">
        La ruta que intentas visitar no existe en Miguni.
      </p>
      <Link to="/" className="btn btn-miguni-primary">
        Ir al inicio
      </Link>
    </section>
  );
}
