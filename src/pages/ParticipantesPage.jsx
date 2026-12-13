import { useCallback, useEffect, useState } from 'react';
import {
  crearParticipante,
  listarParticipantes,
} from '../services/participantesService';
import ParticipanteForm from '../components/participantes/ParticipanteForm';
import ListaParticipantes from '../components/participantes/ListaParticipantes';
import Spinner from '../components/comunes/Spinner';
import Alerta from '../components/comunes/Alerta';

export default function ParticipantesPage() {
  const [participantes, setParticipantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [errorCarga, setErrorCarga] = useState('');
  const [alerta, setAlerta] = useState(null);

  const cargarParticipantes = useCallback(async () => {
    setCargando(true);
    setErrorCarga('');
    try {
      const data = await listarParticipantes();
      setParticipantes(data);
    } catch (err) {
      setErrorCarga(err.message || 'No se pudieron cargar los participantes.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarParticipantes();
  }, [cargarParticipantes]);

  const manejarCrearParticipante = async (datos) => {
    setEnviando(true);
    setAlerta(null);
    try {
      await crearParticipante(datos);
      setAlerta({
        tipo: 'success',
        mensaje: 'Participante registrado correctamente.',
      });
      await cargarParticipantes();
      return true;
    } catch (err) {
      setAlerta({
        tipo: 'danger',
        mensaje: err.message || 'No se pudo registrar el participante.',
      });
      return false;
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section>
      <header className="mb-4">
        <h1 className="h2 mb-1">Participantes</h1>
        <p className="mb-0 text-muted-vintage">
          Registra estudiantes y docentes para habilitar su inscripción en eventos universitarios.
        </p>
      </header>

      {alerta && (
        <Alerta
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}

      {errorCarga && (
        <Alerta
          tipo="danger"
          mensaje={errorCarga}
          onRetry={cargarParticipantes}
        />
      )}

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <ParticipanteForm
            onSubmit={manejarCrearParticipante}
            enviando={enviando}
          />
        </div>
        <div className="col-12 col-lg-8">
          {cargando ? (
            <Spinner mensaje="Cargando participantes..." />
          ) : (
            <ListaParticipantes participantes={participantes} />
          )}
        </div>
      </div>
    </section>
  );
}
