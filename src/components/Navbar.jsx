import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
      <div className="container">
        <span className="navbar-brand">Gestión de eventos</span>
        <div className="navbar-nav">
          <NavLink className="nav-link" to="/">Eventos</NavLink>
          <NavLink className="nav-link" to="/participantes">Participantes</NavLink>
          <NavLink className="nav-link" to="/inscritos">Inscritos</NavLink>
        </div>
      </div>
    </nav>
  );
}
