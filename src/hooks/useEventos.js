import { useCallback, useEffect, useState } from 'react';
import { listarEventos } from '../api/eventosService';

// Hook personalizado: carga la lista de eventos según los filtros
// y expone estado de carga, error y una función para recargar.
export default function useEventos({ q = '', tipo = '' }) {
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError('');
    listarEventos({ q, tipo })
      .then((datos) => { if (activo) setEventos(datos); })
      .catch((err) => { if (activo) setError(err.message); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, [q, tipo, version]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);

  return { eventos, cargando, error, recargar };
}
