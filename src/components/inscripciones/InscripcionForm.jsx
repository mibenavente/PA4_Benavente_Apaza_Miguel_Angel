import { useState } from 'react';

export default function InscripcionForm({
  participantes = [],
  onInscribir,
  enviando = false,
  sinCupos = false,
}) {
  const [participanteId, setParticipanteId] = useState('');
  const [error, setError] = useState('');

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!participanteId) {
      setError('Selecciona un participante para inscribir.');
      return;
    }
    setError('');
    const exito = await onInscribir(participanteId);
    if (exito !== false) {
      setParticipanteId('');
    }
  };

  return (
    <form onSubmit={manejarEnvio} noValidate className="panel-vintage">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="h5 mb-0">Inscribir participante</h3>
        {sinCupos && (
          <span className="badge badge-tipo-conferencia">Cupo lleno</span>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="selector-participante" className="form-label form-label-vintage">
          Participante
        </label>
        <select
          id="selector-participante"
          name="participanteId"
          className={`form-select form-select-vintage ${error ? 'is-invalid' : ''}`}
          value={participanteId}
          onChange={(e) => {
            setParticipanteId(e.target.value);
            if (error) setError('');
          }}
        >
          <option value="">Selecciona un participante</option>
          {participantes.map((participante) => (
            <option key={participante.id} value={participante.id}>
              {participante.nombre} ({participante.tipo})
            </option>
          ))}
        </select>
        {error && <div className="invalid-feedback-vintage">{error}</div>}
      </div>

      <button
        type="submit"
        className="btn btn-miguni-primary w-100"
        disabled={enviando || participantes.length === 0}
      >
        {enviando ? 'Inscribiendo...' : 'Inscribir participante'}
      </button>

      {participantes.length === 0 && (
        <p className="small text-muted-vintage mt-2 mb-0">
          No hay participantes registrados todavía.
        </p>
      )}
    </form>
  );
}
