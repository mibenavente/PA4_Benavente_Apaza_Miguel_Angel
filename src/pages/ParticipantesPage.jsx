import { useEffect, useState } from 'react';
import { listarParticipantes, crearParticipante, inscribir } from '../api/participantesService';
import { listarEventos } from '../api/eventosService';
import { validarParticipante, esFormularioValido } from '../utils/validaciones';
import AlertMessage from '../components/AlertMessage';
import Loader from '../components/Loader';

const VACIO = { nombre: '', email: '', tipo: 'estudiante' };

export default function ParticipantesPage() {
  const [participantes, setParticipantes] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [nuevo, setNuevo] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [inscripcion, setInscripcion] = useState({ eventoId: '', participanteId: '' });
  const [aviso, setAviso] = useState(null);

  const cargar = async () => {
    const [p, e] = await Promise.all([listarParticipantes(), listarEventos()]);
    setParticipantes(p);
    setEventos(e);
  };

  useEffect(() => {
    cargar()
      .catch((err) => setAviso({ clase: 'danger', texto: err.message }))
      .finally(() => setCargando(false));
  }, []);

  const registrar = async (e) => {
    e.preventDefault();
    const errs = validarParticipante(nuevo);
    setErrores(errs);
    if (!esFormularioValido(errs)) return;
    try {
      await crearParticipante(nuevo);
      setNuevo(VACIO);
      setAviso({ clase: 'success', texto: 'Participante registrado correctamente.' });
      await cargar();
    } catch (err) {
      setAviso({ clase: 'danger', texto: err.message });
    }
  };

  const inscribirEnEvento = async (e) => {
    e.preventDefault();
    if (!inscripcion.eventoId || !inscripcion.participanteId) {
      setAviso({ clase: 'warning', texto: 'Seleccione un evento y un participante.' });
      return;
    }
    try {
      await inscribir(inscripcion.eventoId, inscripcion.participanteId);
      setAviso({ clase: 'success', texto: 'Inscripción realizada con éxito.' });
    } catch (err) {
      setAviso({ clase: 'danger', texto: err.message });
    }
  };

  if (cargando) return <Loader />;

  return (
    <>
      <h1 className="h3 mb-4">Participantes</h1>
      <AlertMessage clase={aviso?.clase} texto={aviso?.texto} />

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Registrar participante</h2>
              <form onSubmit={registrar} noValidate>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label">Nombre</label>
                  <input id="nombre" className={`form-control ${errores.nombre ? 'is-invalid' : ''}`} value={nuevo.nombre} onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} />
                  {errores.nombre && <div className="invalid-feedback d-block">{errores.nombre}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Correo</label>
                  <input id="email" className={`form-control ${errores.email ? 'is-invalid' : ''}`} value={nuevo.email} onChange={(e) => setNuevo({ ...nuevo, email: e.target.value })} />
                  {errores.email && <div className="invalid-feedback d-block">{errores.email}</div>}
                </div>
                <div className="mb-3">
                  <label htmlFor="tipoParticipante" className="form-label">Tipo</label>
                  <select id="tipoParticipante" className="form-select" value={nuevo.tipo} onChange={(e) => setNuevo({ ...nuevo, tipo: e.target.value })}>
                    <option value="estudiante">Estudiante</option>
                    <option value="docente">Docente</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary">Registrar</button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Inscribir en evento</h2>
              <form onSubmit={inscribirEnEvento}>
                <div className="mb-3">
                  <label htmlFor="evento" className="form-label">Evento</label>
                  <select id="evento" className="form-select" value={inscripcion.eventoId} onChange={(e) => setInscripcion({ ...inscripcion, eventoId: e.target.value })}>
                    <option value="">Seleccione...</option>
                    {eventos.map((ev) => <option key={ev.id} value={ev.id}>{ev.titulo}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="participante" className="form-label">Participante</label>
                  <select id="participante" className="form-select" value={inscripcion.participanteId} onChange={(e) => setInscripcion({ ...inscripcion, participanteId: e.target.value })}>
                    <option value="">Seleccione...</option>
                    {participantes.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn btn-success">Inscribir</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
