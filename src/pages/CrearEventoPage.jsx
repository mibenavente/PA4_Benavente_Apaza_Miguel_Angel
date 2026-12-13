import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearEvento } from '../services/eventosService';
import EventoForm from '../components/eventos/EventoForm';
import Alerta from '../components/comunes/Alerta';

export default function CrearEventoPage() {
  const navigate = useNavigate();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  const manejarCrear = async (datos) => {
    setEnviando(true);
    setError('');
    try {
      await crearEvento(datos);
      navigate('/', {
        state: {
          alerta: {
            tipo: 'success',
            mensaje: 'Evento registrado correctamente.',
          },
        },
      });
    } catch (err) {
      setError(err.message || 'No se pudo registrar el evento.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="mx-auto" style={{ maxWidth: '820px' }}>
      <header className="mb-4">
        <h1 className="h2 mb-1">Registrar nuevo evento</h1>
        <p className="mb-0 text-muted-vintage">
          Completa los datos para publicar una conferencia, taller o seminario.
        </p>
      </header>

      <Alerta
        tipo="danger"
        mensaje={error}
        onClose={() => setError('')}
      />

      <EventoForm
        onSubmit={manejarCrear}
        onCancel={() => navigate('/')}
        enviando={enviando}
      />
    </section>
  );
}
