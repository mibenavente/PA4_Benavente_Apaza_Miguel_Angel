import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { eliminarEvento, obtenerEvento } from '../services/eventosService';
import { listarParticipantes } from '../services/participantesService';
import {
  cancelarInscripcion,
  inscribirParticipante,
  listarInscripcionesPorEvento,
} from '../services/inscripcionesService';
import { calcularCuposDisponibles } from '../utils/validaciones';
import InscripcionForm from '../components/inscripciones/InscripcionForm';
import ListaInscritos from '../components/inscripciones/ListaInscritos';
import Spinner from '../components/comunes/Spinner';
import Alerta from '../components/comunes/Alerta';
import ConfirmModal from '../components/comunes/ConfirmModal';

const BADGES_TIPO = {
  conferencia: 'badge-tipo-conferencia',
  taller: 'badge-tipo-taller',
  seminario: 'badge-tipo-seminario',
};

export default function DetalleEventoPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evento, setEvento] = useState(null);
  const [participantes, setParticipantes] = useState([]);
  const [inscritos, setInscritos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [alerta, setAlerta] = useState(null);
  const [enviandoInscripcion, setEnviandoInscripcion] = useState(false);

  const [inscripcionACancelar, setInscripcionACancelar] = useState(null);
  const [cancelandoInscripcion, setCancelandoInscripcion] = useState(false);

  const [mostrarConfirmarEliminar, setMostrarConfirmarEliminar] = useState(false);
  const [eliminandoEvento, setEliminandoEvento] = useState(false);

  const cargarDetalle = useCallback(async () => {
    setCargando(true);
    setErrorCarga('');
    try {
      const [eventoData, inscripcionesData, participantesData] = await Promise.all([
        obtenerEvento(id),
        listarInscripcionesPorEvento(id),
        listarParticipantes(),
      ]);

      const mapaParticipantes = new Map(
        participantesData.map((p) => [String(p.id), p])
      );

      const inscritosEnriquecidos = inscripcionesData.map((inscripcion) => ({
        ...inscripcion,
        participante: mapaParticipantes.get(String(inscripcion.participanteId)) || null,
      }));

      setEvento(eventoData);
      setParticipantes(participantesData);
      setInscritos(inscritosEnriquecidos);
    } catch (err) {
      setErrorCarga(err.message || 'No se pudo cargar el detalle del evento.');
    } finally {
      setCargando(false);
    }
  }, [id]);

  useEffect(() => {
    cargarDetalle();
  }, [cargarDetalle]);

  const manejarInscribir = async (participanteId) => {
    setEnviandoInscripcion(true);
    setAlerta(null);
    try {
      await inscribirParticipante({ eventoId: id, participanteId });
      setAlerta({
        tipo: 'success',
        mensaje: 'Participante inscrito correctamente en el evento.',
      });
      await cargarDetalle();
      return true;
    } catch (err) {
      setAlerta({
        tipo: 'danger',
        mensaje: err.message || 'No se pudo completar la inscripción.',
      });
      return false;
    } finally {
      setEnviandoInscripcion(false);
    }
  };

  const confirmarCancelarInscripcion = async () => {
    if (!inscripcionACancelar) return;
    setCancelandoInscripcion(true);
    try {
      await cancelarInscripcion({
        inscripcionId: inscripcionACancelar.id,
        eventoId: id,
      });
      setInscripcionACancelar(null);
      setAlerta({
        tipo: 'success',
        mensaje: 'Inscripción cancelada correctamente.',
      });
      await cargarDetalle();
    } catch (err) {
      setInscripcionACancelar(null);
      setAlerta({
        tipo: 'danger',
        mensaje: err.message || 'No se pudo cancelar la inscripción.',
      });
    } finally {
      setCancelandoInscripcion(false);
    }
  };

  const confirmarEliminarEvento = async () => {
    setEliminandoEvento(true);
    try {
      await eliminarEvento(id);
      navigate('/', {
        state: {
          alerta: {
            tipo: 'success',
            mensaje: `El evento "${evento?.titulo}" fue eliminado correctamente.`,
          },
        },
      });
    } catch (err) {
      setMostrarConfirmarEliminar(false);
      setAlerta({
        tipo: 'danger',
        mensaje: err.message || 'No se pudo eliminar el evento.',
      });
    } finally {
      setEliminandoEvento(false);
    }
  };

  if (cargando) {
    return <Spinner mensaje="Cargando detalle del evento..." />;
  }

  if (errorCarga) {
    return (
      <section>
        <Alerta tipo="danger" mensaje={errorCarga} onRetry={cargarDetalle} />
        <Link to="/" className="btn btn-miguni-secondary">
          Volver al listado
        </Link>
      </section>
    );
  }

  const cuposDisponibles = calcularCuposDisponibles(evento);

  return (
    <section>
      <div className="mb-3">
        <Link to="/" className="btn btn-sm btn-miguni-outline">
          ← Volver a eventos
        </Link>
      </div>

      {alerta && (
        <Alerta
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}

      <article className="panel-vintage mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
          <div>
            <span className={`badge ${BADGES_TIPO[evento.tipo] || 'badge-tipo-conferencia'} text-capitalize mb-2`}>
              {evento.tipo}
            </span>
            <h1 className="h2 mb-0">{evento.titulo}</h1>
          </div>

          <div className="d-flex gap-2">
            <Link to={`/eventos/${evento.id}/editar`} className="btn btn-miguni-secondary">
              Editar evento
            </Link>
            <button
              type="button"
              className="btn btn-miguni-outline"
              onClick={() => setMostrarConfirmarEliminar(true)}
            >
              Eliminar evento
            </button>
          </div>
        </div>

        <p className="mb-4">
          {evento.descripcion || 'Sin descripción adicional registrada.'}
        </p>

        <div className="row g-3 small">
          <div className="col-6 col-md-3">
            <div className="text-muted-vintage">Fecha</div>
            <div className="fw-semibold">{evento.fecha}</div>
          </div>
          <div className="col-6 col-md-3">
            <div className="text-muted-vintage">Hora</div>
            <div className="fw-semibold">{evento.hora}</div>
          </div>
          <div className="col-6 col-md-3">
            <div className="text-muted-vintage">Lugar</div>
            <div className="fw-semibold">{evento.lugar}</div>
          </div>
          <div className="col-6 col-md-3">
            <div className="text-muted-vintage">Cupos disponibles</div>
            <div className="fw-semibold">
              {cuposDisponibles} / {evento.cupo} ({evento.inscritosCount} inscritos)
            </div>
          </div>
        </div>
      </article>

      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <InscripcionForm
            participantes={participantes}
            onInscribir={manejarInscribir}
            enviando={enviandoInscripcion}
            sinCupos={cuposDisponibles === 0}
          />
        </div>
        <div className="col-12 col-lg-7">
          <ListaInscritos
            inscritos={inscritos}
            onCancelar={(item) => setInscripcionACancelar(item)}
            procesando={cancelandoInscripcion}
          />
        </div>
      </div>

      <ConfirmModal
        visible={Boolean(inscripcionACancelar)}
        titulo="Cancelar inscripción"
        mensaje={`¿Deseas cancelar la inscripción de ${
          inscripcionACancelar?.participante?.nombre || 'este participante'
        }?`}
        textoConfirmar="Sí, cancelar"
        procesando={cancelandoInscripcion}
        onConfirm={confirmarCancelarInscripcion}
        onCancel={() => setInscripcionACancelar(null)}
      />

      <ConfirmModal
        visible={mostrarConfirmarEliminar}
        titulo="Eliminar evento"
        mensaje={`¿Estás seguro de eliminar el evento "${evento.titulo}"? También se eliminarán sus inscripciones.`}
        textoConfirmar="Sí, eliminar"
        procesando={eliminandoEvento}
        onConfirm={confirmarEliminarEvento}
        onCancel={() => setMostrarConfirmarEliminar(false)}
      />
    </section>
  );
}
