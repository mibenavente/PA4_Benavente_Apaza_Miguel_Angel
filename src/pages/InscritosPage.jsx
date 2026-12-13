import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { listarEventos } from '../api/eventosService';
import { listarInscritos } from '../api/participantesService';
import Loader from '../components/Loader';
import AlertMessage from '../components/AlertMessage';
import EmptyState from '../components/EmptyState';

export default function InscritosPage() {
  const [params, setParams] = useSearchParams();
  const eventoId = params.get('eventoId') || '';
  const [eventos, setEventos] = useState([]);
  const [inscritos, setInscritos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listarEventos().then(setEventos).catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!eventoId) {
      setInscritos([]);
      return undefined;
    }
    let activo = true;
    setCargando(true);
    setError('');
    listarInscritos(eventoId)
      .then((datos) => { if (activo) setInscritos(datos); })
      .catch((err) => { if (activo) setError(err.message); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, [eventoId]);

  return (
    <>
      <h1 className="h3 mb-4">Inscritos por evento</h1>
      <div className="mb-4">
        <label htmlFor="selectEvento" className="form-label">Seleccione un evento</label>
        <select
          id="selectEvento"
          className="form-select"
          value={eventoId}
          onChange={(e) => setParams(e.target.value ? { eventoId: e.target.value } : {})}
        >
          <option value="">Seleccione...</option>
          {eventos.map((ev) => <option key={ev.id} value={ev.id}>{ev.titulo}</option>)}
        </select>
      </div>

      <AlertMessage clase="danger" texto={error} />
      {cargando && <Loader />}

      {eventoId && !cargando && !error && inscritos.length === 0 && (
        <EmptyState mensaje="Este evento aún no tiene inscritos." />
      )}

      {inscritos.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr><th>Nombre</th><th>Correo</th><th>Tipo</th></tr>
            </thead>
            <tbody>
              {inscritos.map((i) => (
                <tr key={i.id}>
                  <td>{i.participante?.nombre}</td>
                  <td>{i.participante?.email}</td>
                  <td>{i.participante?.tipo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
