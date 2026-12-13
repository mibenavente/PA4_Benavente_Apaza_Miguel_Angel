import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import InicioPage from './pages/InicioPage';
import CrearEventoPage from './pages/CrearEventoPage';
import DetalleEventoPage from './pages/DetalleEventoPage';
import EditarEventoPage from './pages/EditarEventoPage';
import ParticipantesPage from './pages/ParticipantesPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="container pb-5 flex-grow-1">
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/eventos/nuevo" element={<CrearEventoPage />} />
          <Route path="/eventos/:id" element={<DetalleEventoPage />} />
          <Route path="/eventos/:id/editar" element={<EditarEventoPage />} />
          <Route path="/participantes" element={<ParticipantesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
