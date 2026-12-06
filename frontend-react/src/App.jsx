import { Routes, Route, Navigate } from 'react-router-dom';
import MatriculasPage from './pages/MatriculasPage';
import CalificacionesPage from './pages/CalificacionesPage';
import HorariosPage from './pages/HorariosPage';


function App() {
  return (
    <Routes>
      {/* Redirige la raíz a /matriculas por defecto */}
      <Route path="/" element={<Navigate to="/matriculas" replace />} />
      
      {/* Rutas de los módulos */}
      <Route path="/matriculas" element={<MatriculasPage />} />
      <Route path="/calificaciones" element={<CalificacionesPage />} />
      <Route path="/horarios" element={<HorariosPage />} />
    </Routes>
  );
}

export default App;