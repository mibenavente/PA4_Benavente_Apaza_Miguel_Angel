import { NavLink, Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-miguni sticky-top mb-4">
      <div className="container">
        <Link className="navbar-brand" to="/">
          MIG<span>UNI</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#miguniNavbar"
          aria-controls="miguniNavbar"
          aria-expanded="false"
          aria-label="Alternar navegación"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="miguniNavbar">
          <ul className="navbar-nav ms-auto gap-lg-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Eventos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/eventos/nuevo">
                Nuevo evento
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/participantes">
                Participantes
              </NavLink>
            </li>
            <li className="nav-item d-flex align-items-center mt-2 mt-lg-0">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
