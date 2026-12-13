const ETIQUETAS_TIPO = {
  estudiante: 'Estudiante',
  docente: 'Docente',
};

const CLASES_TIPO = {
  estudiante: 'badge-participante-estudiante',
  docente: 'badge-participante-docente',
};

export default function ListaParticipantes({ participantes = [] }) {
  if (participantes.length === 0) {
    return (
      <div className="panel-vintage text-center py-4">
        <p className="mb-0 text-muted-vintage">
          Aún no hay participantes registrados en la plataforma.
        </p>
      </div>
    );
  }

  return (
    <div className="panel-vintage">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Participantes registrados</h2>
        <span className="badge badge-tipo-seminario">{participantes.length}</span>
      </div>

      <div className="table-responsive">
        <table className="table table-vintage align-middle mb-0">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo electrónico</th>
              <th>Tipo</th>
            </tr>
          </thead>
          <tbody>
            {participantes.map((participante) => (
              <tr key={participante.id}>
                <td className="fw-semibold">{participante.nombre}</td>
                <td>{participante.email}</td>
                <td>
                  <span className={`badge ${CLASES_TIPO[participante.tipo] || 'badge-participante-estudiante'}`}>
                    {ETIQUETAS_TIPO[participante.tipo] || participante.tipo}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
