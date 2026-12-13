import { useState } from 'react';
import { validarParticipante } from '../../utils/validaciones';

const ESTADO_INICIAL = {
  nombre: '',
  email: '',
  tipo: 'estudiante',
};

export default function ParticipanteForm({ onSubmit, enviando = false }) {
  const [valores, setValores] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setValores((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const erroresValidacion = validarParticipante(valores);
    if (Object.keys(erroresValidacion).length > 0) {
      setErrores(erroresValidacion);
      return;
    }

    setErrores({});
    const exito = await onSubmit(valores);
    if (exito !== false) {
      setValores(ESTADO_INICIAL);
    }
  };

  return (
    <form onSubmit={manejarEnvio} noValidate className="panel-vintage">
      <h2 className="h4 mb-3">Registrar participante</h2>

      <div className="mb-3">
        <label htmlFor="participante-nombre" className="form-label form-label-vintage">
          Nombre completo
        </label>
        <input
          id="participante-nombre"
          name="nombre"
          type="text"
          className={`form-control form-control-vintage ${errores.nombre ? 'is-invalid' : ''}`}
          value={valores.nombre}
          onChange={manejarCambio}
          placeholder="Ej. María Gómez"
        />
        {errores.nombre && (
          <div className="invalid-feedback-vintage">{errores.nombre}</div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="participante-email" className="form-label form-label-vintage">
          Correo electrónico
        </label>
        <input
          id="participante-email"
          name="email"
          type="email"
          className={`form-control form-control-vintage ${errores.email ? 'is-invalid' : ''}`}
          value={valores.email}
          onChange={manejarCambio}
          placeholder="nombre@continental.edu.pe"
        />
        {errores.email && (
          <div className="invalid-feedback-vintage">{errores.email}</div>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="participante-tipo" className="form-label form-label-vintage">
          Rol universitario
        </label>
        <select
          id="participante-tipo"
          name="tipo"
          className={`form-select form-select-vintage ${errores.tipo ? 'is-invalid' : ''}`}
          value={valores.tipo}
          onChange={manejarCambio}
        >
          <option value="estudiante">Estudiante</option>
          <option value="docente">Docente</option>
        </select>
        {errores.tipo && (
          <div className="invalid-feedback-vintage">{errores.tipo}</div>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-miguni-primary w-100"
        disabled={enviando}
      >
        {enviando ? 'Registrando...' : 'Registrar participante'}
      </button>
    </form>
  );
}
