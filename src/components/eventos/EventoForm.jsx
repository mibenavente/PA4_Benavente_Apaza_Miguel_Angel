import { useEffect, useState } from 'react';
import { validarEvento } from '../../utils/validaciones';

const ESTADO_INICIAL = {
  titulo: '',
  tipo: '',
  fecha: '',
  hora: '',
  lugar: '',
  descripcion: '',
  cupo: '',
};

export default function EventoForm({
  valoresIniciales = null,
  esEdicion = false,
  onSubmit,
  onCancel,
  enviando = false,
}) {
  const [valores, setValores] = useState(valoresIniciales || ESTADO_INICIAL);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (valoresIniciales) {
      setValores({
        titulo: valoresIniciales.titulo || '',
        tipo: valoresIniciales.tipo || '',
        fecha: valoresIniciales.fecha || '',
        hora: valoresIniciales.hora || '',
        lugar: valoresIniciales.lugar || '',
        descripcion: valoresIniciales.descripcion || '',
        cupo: valoresIniciales.cupo ?? '',
        inscritosCount: valoresIniciales.inscritosCount ?? 0,
      });
    }
  }, [valoresIniciales]);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setValores((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    const erroresValidacion = validarEvento(valores, { esEdicion });
    if (Object.keys(erroresValidacion).length > 0) {
      setErrores(erroresValidacion);
      return;
    }
    setErrores({});
    onSubmit(valores);
  };

  return (
    <form onSubmit={manejarEnvio} noValidate className="panel-vintage">
      <div className="row g-3">
        <div className="col-12">
          <label htmlFor="evento-titulo" className="form-label form-label-vintage">
            Título del evento
          </label>
          <input
            id="evento-titulo"
            name="titulo"
            type="text"
            className={`form-control form-control-vintage ${errores.titulo ? 'is-invalid' : ''}`}
            value={valores.titulo}
            onChange={manejarCambio}
            placeholder="Entre 5 y 100 caracteres"
          />
          {errores.titulo && (
            <div className="invalid-feedback-vintage">{errores.titulo}</div>
          )}
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="evento-tipo" className="form-label form-label-vintage">
            Tipo
          </label>
          <select
            id="evento-tipo"
            name="tipo"
            className={`form-select form-select-vintage ${errores.tipo ? 'is-invalid' : ''}`}
            value={valores.tipo}
            onChange={manejarCambio}
          >
            <option value="">Selecciona un tipo</option>
            <option value="conferencia">Conferencia</option>
            <option value="taller">Taller</option>
            <option value="seminario">Seminario</option>
          </select>
          {errores.tipo && (
            <div className="invalid-feedback-vintage">{errores.tipo}</div>
          )}
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="evento-fecha" className="form-label form-label-vintage">
            Fecha
          </label>
          <input
            id="evento-fecha"
            name="fecha"
            type="date"
            className={`form-control form-control-vintage ${errores.fecha ? 'is-invalid' : ''}`}
            value={valores.fecha}
            onChange={manejarCambio}
          />
          {errores.fecha && (
            <div className="invalid-feedback-vintage">{errores.fecha}</div>
          )}
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="evento-hora" className="form-label form-label-vintage">
            Hora
          </label>
          <input
            id="evento-hora"
            name="hora"
            type="time"
            className={`form-control form-control-vintage ${errores.hora ? 'is-invalid' : ''}`}
            value={valores.hora}
            onChange={manejarCambio}
          />
          {errores.hora && (
            <div className="invalid-feedback-vintage">{errores.hora}</div>
          )}
        </div>

        <div className="col-12 col-md-8">
          <label htmlFor="evento-lugar" className="form-label form-label-vintage">
            Lugar
          </label>
          <input
            id="evento-lugar"
            name="lugar"
            type="text"
            className={`form-control form-control-vintage ${errores.lugar ? 'is-invalid' : ''}`}
            value={valores.lugar}
            onChange={manejarCambio}
            placeholder="Ej. Auditorio Principal"
          />
          {errores.lugar && (
            <div className="invalid-feedback-vintage">{errores.lugar}</div>
          )}
        </div>

        <div className="col-12 col-md-4">
          <label htmlFor="evento-cupo" className="form-label form-label-vintage">
            Cupo máximo
          </label>
          <input
            id="evento-cupo"
            name="cupo"
            type="number"
            min="1"
            step="1"
            className={`form-control form-control-vintage ${errores.cupo ? 'is-invalid' : ''}`}
            value={valores.cupo}
            onChange={manejarCambio}
            placeholder="Ej. 50"
          />
          {errores.cupo && (
            <div className="invalid-feedback-vintage">{errores.cupo}</div>
          )}
        </div>

        <div className="col-12">
          <label htmlFor="evento-descripcion" className="form-label form-label-vintage">
            Descripción (opcional)
          </label>
          <textarea
            id="evento-descripcion"
            name="descripcion"
            rows="3"
            className={`form-control form-control-vintage ${errores.descripcion ? 'is-invalid' : ''}`}
            value={valores.descripcion}
            onChange={manejarCambio}
            placeholder="Máximo 500 caracteres"
          />
          {errores.descripcion && (
            <div className="invalid-feedback-vintage">{errores.descripcion}</div>
          )}
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button
          type="submit"
          className="btn btn-miguni-primary"
          disabled={enviando}
        >
          {enviando
            ? 'Guardando...'
            : esEdicion
            ? 'Guardar cambios'
            : 'Registrar evento'}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-miguni-secondary"
            onClick={onCancel}
            disabled={enviando}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
