export default function EventoFiltros({ filtros, onChange, onLimpiar }) {
  const manejarCampo = (e) => {
    const { name, value } = e.target;
    onChange({ ...filtros, [name]: value });
  };

  return (
    <section className="panel-vintage mb-4" aria-label="Filtros de eventos">
      <div className="row g-3 align-items-end">
        <div className="col-12 col-md-4">
          <label htmlFor="filtro-titulo" className="form-label form-label-vintage">
            Buscar por título
          </label>
          <input
            id="filtro-titulo"
            name="titulo"
            type="search"
            className="form-control form-control-vintage"
            placeholder="Ej. Inteligencia Artificial..."
            value={filtros.titulo}
            onChange={manejarCampo}
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <label htmlFor="filtro-tipo" className="form-label form-label-vintage">
            Tipo de evento
          </label>
          <select
            id="filtro-tipo"
            name="tipo"
            className="form-select form-select-vintage"
            value={filtros.tipo}
            onChange={manejarCampo}
          >
            <option value="">Todos los tipos</option>
            <option value="conferencia">Conferencia</option>
            <option value="taller">Taller</option>
            <option value="seminario">Seminario</option>
          </select>
        </div>

        <div className="col-6 col-md-2">
          <label htmlFor="filtro-fecha-desde" className="form-label form-label-vintage">
            Desde
          </label>
          <input
            id="filtro-fecha-desde"
            name="fechaDesde"
            type="date"
            className="form-control form-control-vintage"
            value={filtros.fechaDesde}
            onChange={manejarCampo}
          />
        </div>

        <div className="col-6 col-md-2">
          <label htmlFor="filtro-fecha-hasta" className="form-label form-label-vintage">
            Hasta
          </label>
          <input
            id="filtro-fecha-hasta"
            name="fechaHasta"
            type="date"
            className="form-control form-control-vintage"
            value={filtros.fechaHasta}
            onChange={manejarCampo}
          />
        </div>

        <div className="col-12 col-md-1 d-grid">
          <button
            type="button"
            className="btn btn-miguni-secondary"
            onClick={onLimpiar}
            title="Limpiar filtros"
          >
            Limpiar
          </button>
        </div>
      </div>
    </section>
  );
}
