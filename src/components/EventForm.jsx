import { useState } from 'react';
import { validarEvento, esFormularioValido } from '../utils/validaciones';
import AlertMessage from './AlertMessage';

function Campo({ nombre, etiqueta, error, children }) {
  return (
    <div className="mb-3">
      <label htmlFor={nombre} className="form-label">{etiqueta}</label>
      {children}
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}

export default function EventForm({ inicial, onGuardar, onCancelar }) {
  const [valores, setValores] = useState(inicial);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  const cambiar = (e) => setValores({ ...valores, [e.target.name]: e.target.value });
  const clase = (nombre) => `form-control ${errores[nombre] ? 'is-invalid' : ''}`;

  const enviar = async (e) => {
    e.preventDefault();
    const errs = validarEvento(valores);
    setErrores(errs);
    if (!esFormularioValido(errs)) return;

    setEnviando(true);
    setError('');
    try {
      await onGuardar({ ...valores, cupo: Number(valores.cupo) });
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={enviar} noValidate>
      <AlertMessage clase="danger" texto={error} />

      <Campo nombre="titulo" etiqueta="Título" error={errores.titulo}>
        <input id="titulo" name="titulo" className={clase('titulo')} value={valores.titulo} onChange={cambiar} />
      </Campo>

      <Campo nombre="tipo" etiqueta="Tipo" error={errores.tipo}>
        <select id="tipo" name="tipo" className={clase('tipo')} value={valores.tipo} onChange={cambiar}>
          <option value="conferencia">Conferencia</option>
          <option value="taller">Taller</option>
          <option value="seminario">Seminario</option>
        </select>
      </Campo>

      <Campo nombre="fecha" etiqueta="Fecha" error={errores.fecha}>
        <input id="fecha" name="fecha" type="date" className={clase('fecha')} value={valores.fecha} onChange={cambiar} />
      </Campo>

      <Campo nombre="lugar" etiqueta="Lugar" error={errores.lugar}>
        <input id="lugar" name="lugar" className={clase('lugar')} value={valores.lugar} onChange={cambiar} />
      </Campo>

      <Campo nombre="cupo" etiqueta="Cupo" error={errores.cupo}>
        <input id="cupo" name="cupo" type="number" min="1" className={clase('cupo')} value={valores.cupo} onChange={cambiar} />
      </Campo>

      <Campo nombre="descripcion" etiqueta="Descripción (opcional)">
        <textarea id="descripcion" name="descripcion" rows="3" className="form-control" value={valores.descripcion} onChange={cambiar} />
      </Campo>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
