import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmptyState from './components/EmptyState';
import EventosPage from './pages/EventosPage';
import EventoFormPage from './pages/EventoFormPage';
import ParticipantesPage from './pages/ParticipantesPage';
import InscritosPage from './pages/InscritosPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<EventosPage />} />
          <Route path="/eventos/nuevo" element={<EventoFormPage />} />
          <Route path="/eventos/:id/editar" element={<EventoFormPage />} />
          <Route path="/participantes" element={<ParticipantesPage />} />
          <Route path="/inscritos" element={<InscritosPage />} />
          <Route path="*" element={<EmptyState mensaje="Página no encontrada." />} />
        </Routes>
      </main>
    </>
  );
}
