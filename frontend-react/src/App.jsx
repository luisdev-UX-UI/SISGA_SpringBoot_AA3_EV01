import { Routes, Route, Navigate } from 'react-router-dom';
import MatriculasPage from './pages/MatriculasPage';
import CalificacionesPage from './pages/CalificacionesPage';
import HorariosPage from './pages/HorariosPage';
import AsignaturasPage from './pages/AsignaturasPage';
import DocentesPage from './pages/DocentesPage';
import EstudiantesPage from './pages/EstudiantesPage';



function App() {
  return (
    <Routes>
      {/* Redirige la raíz a /matriculas por defecto */}
      <Route path="/" element={<Navigate to="/matriculas" replace />} />
      
      {/* Rutas de los módulos */}
      <Route path="/matriculas" element={<MatriculasPage />} />
      <Route path="/calificaciones" element={<CalificacionesPage />} />
      <Route path="/horarios" element={<HorariosPage />} />
      <Route path="/asignaturas" element={<AsignaturasPage />} />
      <Route path="/docentes" element={<DocentesPage />} />
      <Route path="/estudiantes" element={<EstudiantesPage />} />
    </Routes>
  );
}

export default App;