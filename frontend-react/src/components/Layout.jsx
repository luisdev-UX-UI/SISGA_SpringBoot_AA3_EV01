import Sidebar from './Sidebar';
import './Layout.css';

/**
 * Componente Layout que envuelve todas las páginas.
 * Proporciona un header, un sidebar de navegación y un contenedor principal.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Contenido de la página.
 * @param {string} props.titulo - Título de la página actual.
 */
const Layout = ({ children, titulo }) => {
    return (
        <div className="layout-container">
            {/* Header */}
            <header className="layout-header">
                <h1>SISGA - Sistema de Gestión Académica</h1>
            </header>

            {/* Cuerpo: Sidebar + Contenido */}
            <div className="layout-body">
                <Sidebar />
                <main className="layout-main">
                    <h2>{titulo}</h2>
                    {children}
                </main>
            </div>

            {/* Footer */}
            <footer className="layout-footer">
                © 2026 SISGA - Evidencia AA4-EV03
            </footer>
        </div>
    );
};

export default Layout;