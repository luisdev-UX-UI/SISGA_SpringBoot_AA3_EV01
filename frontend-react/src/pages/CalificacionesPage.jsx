import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import FormularioCalificacion from '../components/FormularioCalificacion';
import ListaCalificaciones from '../components/ListaCalificaciones';
import { obtenerCalificaciones, eliminarCalificacion } from '../services/calificacionService';

/**
 * Página principal del módulo de Calificaciones.
 * Muestra el listado y permite eliminar registros.
 */
const CalificacionesPage = () => {
    const [calificaciones, setCalificaciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [calificacionEditar, setCalificacionEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    // Cargar las calificaciones al montar el componente
    useEffect(() => {
        let ignore = false;
        const cargarCalificaciones = async () => {
            try {
                const data = await obtenerCalificaciones();
                if (!ignore) setCalificaciones(data);
            } catch {
                if (!ignore) console.error("Error al cargar las calificaciones");
            } finally {
                if (!ignore) setCargando(false);
            }
        };
        cargarCalificaciones();
        return () => { ignore = true; };
    }, []);

    // Manejar la eliminación de una calificación
    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de eliminar esta calificación?")) {
            try {
                await eliminarCalificacion(id);
                const data = await obtenerCalificaciones();
                setCalificaciones(data);
            } catch {
                alert("Error al eliminar la calificación");
            }
        }
    };

    // Manejar guardado (crear o editar)
    const handleGuardado = () => {
        setCalificacionEditar(null);
        setMostrarFormulario(false);
        const recargar = async () => {
            const data = await obtenerCalificaciones();
            setCalificaciones(data);
        };
        recargar();
    };

    // Mostrar formulario para nueva calificación
    const handleNueva = () => {
        setCalificacionEditar(null);
        setMostrarFormulario(true);
    };

    // Mostrar formulario para editar una calificación existente
    const handleEditar = (cal) => {
        setCalificacionEditar(cal);
        setMostrarFormulario(true);
    };

    return (
        <Layout titulo="Gestión de Calificaciones">
            {mostrarFormulario ? (
                <FormularioCalificacion
                    key={calificacionEditar ? `edit-${calificacionEditar.idCalificacion}` : 'nuevo'}
                    calificacionEditar={calificacionEditar}
                    onGuardado={handleGuardado}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                cargando ? (
                    <p style={{ textAlign: 'center' }}>Cargando calificaciones...</p>
                ) : (
                    <ListaCalificaciones
                        calificaciones={calificaciones}
                        onEliminar={handleEliminar}
                        onEditar={handleEditar}
                        onNueva={handleNueva}
                    />
                )
            )}
        </Layout>
    );
};

export default CalificacionesPage;