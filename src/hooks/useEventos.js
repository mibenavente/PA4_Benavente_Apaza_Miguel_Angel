import { useCallback, useEffect, useState } from 'react';
import { listarEventos } from '../services/eventosService';

const FILTROS_INICIALES = {
  titulo: '',
  tipo: '',
  fechaDesde: '',
  fechaHasta: '',
};

export function useEventos() {
  const [eventos, setEventos] = useState([]);
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarEventos = useCallback(async (filtrosActuales = filtros) => {
    setCargando(true);
    setError('');
    try {
      const data = await listarEventos(filtrosActuales);
      setEventos(data);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los eventos.');
    } finally {
      setCargando(false);
    }
  }, [filtros]);

  useEffect(() => {
    cargarEventos(filtros);
  }, [cargarEventos, filtros]);

  const limpiarFiltros = () => {
    setFiltros(FILTROS_INICIALES);
  };

  return {
    eventos,
    filtros,
    setFiltros,
    limpiarFiltros,
    cargando,
    error,
    recargar: () => cargarEventos(filtros),
  };
}
