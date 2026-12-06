import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

/**
 * Menú lateral de navegación del SISGA.
 * Muestra los módulos principales según el mapa de navegación.
 */
const Sidebar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <aside className="sidebar">
            <nav>
                <ul>
                    <li>
                        <Link to="/dashboard" className={`sidebar-link ${isActive('/dashboard')}`}>
                            🏠 Inicio
                        </Link>
                    </li>
                    <li>
                        <Link to="/matriculas" className={`sidebar-link ${isActive('/matriculas')}`}>
                            📋 Matrículas
                        </Link>
                    </li>
                    <li>
                        <Link to="/calificaciones" className={`sidebar-link ${isActive('/calificaciones')}`}>
                            📝 Calificaciones
                        </Link>
                    </li>
                    <li>
                        <Link to="/horarios" className={`sidebar-link ${isActive('/horarios')}`}>
                            ⏰ Horarios
                        </Link>
                    </li>
                    <li>
                        <Link to="/reportes" className={`sidebar-link ${isActive('/reportes')}`}>
                            📊 Reportes
                        </Link>
                    </li>
                    <li>
                        <Link to="/asignaturas" className={`sidebar-link ${isActive('/asignaturas')}`}>
                         📚 Asignaturas
                        </Link>
                    </li>
                    <li>
                        <Link to="/docentes" className={`sidebar-link ${isActive('/docentes')}`}>
                         👨‍🏫 Docentes
                        </Link>
                    </li>
                    <li>
                         <Link to="/estudiantes" className={`sidebar-link ${isActive('/estudiantes')}`}>
                         👨‍🎓 Estudiantes
                        </Link>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;