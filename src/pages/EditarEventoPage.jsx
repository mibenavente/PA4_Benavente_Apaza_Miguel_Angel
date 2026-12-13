import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { actualizarEvento, obtenerEvento } from '../services/eventosService';
import EventoForm from '../components/eventos/EventoForm';
import Spinner from '../components/comunes/Spinner';
import Alerta from '../components/comunes/Alerta';

export default function EditarEventoPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evento, setEvento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [errorCarga, setErrorCarga] = useState('');
  const [errorEnvio, setErrorEnvio] = useState('');

  const cargarEvento = useCallback(async () => {
    setCargando(true);
    setErrorCarga('');
    try {
      const data = await obtenerEvento(id);
      setEvento(data);
    } catch (err) {
      setErrorCarga(err.message || 'No se pudo cargar el evento.');
    } finally {
      setCargando(false);
    }
  }, [id]);

  useEffect(() => {
    cargarEvento();
  }, [cargarEvento]);

  const manejarActualizar = async (datos) => {
    setEnviando(true);
    setErrorEnvio('');
    try {
      await actualizarEvento(id, datos);
      navigate('/', {
        state: {
          alerta: {
            tipo: 'success',
            mensaje: 'Evento actualizado correctamente.',
          },
        },
      });
    } catch (err) {
      setErrorEnvio(err.message || 'No se pudo actualizar el evento.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="mx-auto" style={{ maxWidth: '820px' }}>
      <header className="mb-4">
        <h1 className="h2 mb-1">Editar evento</h1>
        <p className="mb-0 text-muted-vintage">
          Actualiza la información del evento universitario seleccionado.
        </p>
      </header>

      {cargando ? (
        <Spinner mensaje="Cargando datos del evento..." />
      ) : errorCarga ? (
        <Alerta tipo="danger" mensaje={errorCarga} onRetry={cargarEvento} />
      ) : (
        <>
          <Alerta
            tipo="danger"
            mensaje={errorEnvio}
            onClose={() => setErrorEnvio('')}
          />
          <EventoForm
            valoresIniciales={evento}
            esEdicion
            onSubmit={manejarActualizar}
            onCancel={() => navigate(`/eventos/${id}`)}
            enviando={enviando}
          />
        </>
      )}
    </section>
  );
}
