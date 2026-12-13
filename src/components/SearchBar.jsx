export default function SearchBar({ valor, onChange }) {
  return (
    <div className="input-group">
      <span className="input-group-text">Buscar</span>
      <input
        type="search"
        className="form-control"
        aria-label="Buscar eventos"
        placeholder="Título, lugar o descripción"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
