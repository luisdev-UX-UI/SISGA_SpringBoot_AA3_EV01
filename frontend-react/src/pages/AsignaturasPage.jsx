import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import FormularioAsignatura from '../components/FormularioAsignatura';
import ListaAsignaturas from '../components/ListaAsignaturas';
import { obtenerAsignaturas, eliminarAsignatura } from '../services/asignaturaService';

const AsignaturasPage = () => {
    const [asignaturas, setAsignaturas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [asignaturaEditar, setAsignaturaEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        let ignore = false;
        const cargarAsignaturas = async () => {
            try {
                const data = await obtenerAsignaturas();
                if (!ignore) setAsignaturas(data);
            } catch {
                if (!ignore) console.error("Error al cargar las asignaturas");
            } finally {
                if (!ignore) setCargando(false);
            }
        };
        cargarAsignaturas();
        return () => { ignore = true; };
    }, []);

    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de eliminar esta asignatura?")) {
            try {
                await eliminarAsignatura(id);
                const data = await obtenerAsignaturas();
                setAsignaturas(data);
            } catch {
                alert("Error al eliminar la asignatura");
            }
        }
    };

    const handleGuardado = () => {
        setAsignaturaEditar(null);
        setMostrarFormulario(false);
        const recargar = async () => {
            const data = await obtenerAsignaturas();
            setAsignaturas(data);
        };
        recargar();
    };

    const handleNueva = () => {
        setAsignaturaEditar(null);
        setMostrarFormulario(true);
    };

    const handleEditar = (asig) => {
        setAsignaturaEditar(asig);
        setMostrarFormulario(true);
    };

    return (
        <Layout titulo="Gestión de Asignaturas">
            {mostrarFormulario ? (
                <FormularioAsignatura
                    key={asignaturaEditar ? `edit-${asignaturaEditar.idAsignatura}` : 'nuevo'}
                    asignaturaEditar={asignaturaEditar}
                    onGuardado={handleGuardado}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                cargando ? (
                    <p style={{ textAlign: 'center' }}>Cargando asignaturas...</p>
                ) : (
                    <ListaAsignaturas
                        asignaturas={asignaturas}
                        onEliminar={handleEliminar}
                        onEditar={handleEditar}
                        onNueva={handleNueva}
                    />
                )
            )}
        </Layout>
    );
};

export default AsignaturasPage;