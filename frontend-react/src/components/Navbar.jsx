import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <Link to="/matriculas" className={`nav-link ${isActive('/matriculas')}`}>Matrículas</Link>
            <Link to="/calificaciones" className={`nav-link ${isActive('/calificaciones')}`}>Calificaciones</Link>
        </nav>
    );
};

export default Navbar;