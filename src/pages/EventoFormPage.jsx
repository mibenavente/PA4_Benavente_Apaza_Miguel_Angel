import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { obtenerEvento, crearEvento, actualizarEvento } from '../api/eventosService';
import EventForm from '../components/EventForm';
import Loader from '../components/Loader';
import AlertMessage from '../components/AlertMessage';

const VACIO = { titulo: '', tipo: 'conferencia', fecha: '', lugar: '', cupo: '', descripcion: '' };

export default function EventoFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editando = Boolean(id);
  const [inicial, setInicial] = useState(editando ? null : VACIO);
  const [cargando, setCargando] = useState(editando);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editando) return undefined;
    let activo = true;
    obtenerEvento(id)
      .then((datos) => { if (activo) setInicial(datos); })
      .catch((err) => { if (activo) setError(err.message); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, [id, editando]);

  const guardar = async (datos) => {
    if (editando) await actualizarEvento(id, datos);
    else await crearEvento(datos);
    navigate('/');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7">
        <h1 className="h3 mb-4">{editando ? 'Editar evento' : 'Nuevo evento'}</h1>
        {cargando && <Loader />}
        <AlertMessage clase="danger" texto={error} />
        {inicial && (
          <EventForm
            key={inicial.id ?? 'nuevo'}
            inicial={{ ...VACIO, ...inicial }}
            onGuardar={guardar}
            onCancelar={() => navigate('/')}
          />
        )}
      </div>
    </div>
  );
}
