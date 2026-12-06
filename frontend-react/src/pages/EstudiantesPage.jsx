import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import FormularioEstudiante from '../components/FormularioEstudiante';
import ListaEstudiantes from '../components/ListaEstudiantes';
import { obtenerEstudiantes, eliminarEstudiante } from '../services/estudianteService';

const EstudiantesPage = () => {
    const [estudiantes, setEstudiantes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [estudianteEditar, setEstudianteEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        let ignore = false;
        const cargarEstudiantes = async () => {
            try {
                const data = await obtenerEstudiantes();
                if (!ignore) setEstudiantes(data);
            } catch {
                if (!ignore) console.error("Error al cargar los estudiantes");
            } finally {
                if (!ignore) setCargando(false);
            }
        };
        cargarEstudiantes();
        return () => { ignore = true; };
    }, []);

    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de eliminar este estudiante?")) {
            try {
                await eliminarEstudiante(id);
                const data = await obtenerEstudiantes();
                setEstudiantes(data);
            } catch {
                alert("Error al eliminar el estudiante");
            }
        }
    };

    const handleGuardado = () => {
        setEstudianteEditar(null);
        setMostrarFormulario(false);
        const recargar = async () => {
            const data = await obtenerEstudiantes();
            setEstudiantes(data);
        };
        recargar();
    };

    const handleNueva = () => {
        setEstudianteEditar(null);
        setMostrarFormulario(true);
    };

    const handleEditar = (est) => {
        setEstudianteEditar(est);
        setMostrarFormulario(true);
    };

    return (
        <Layout titulo="Gestión de Estudiantes">
            {mostrarFormulario ? (
                <FormularioEstudiante
                    key={estudianteEditar ? `edit-${estudianteEditar.idEstudiante}` : 'nuevo'}
                    estudianteEditar={estudianteEditar}
                    onGuardado={handleGuardado}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                cargando ? (
                    <p style={{ textAlign: 'center' }}>Cargando estudiantes...</p>
                ) : (
                    <ListaEstudiantes
                        estudiantes={estudiantes}
                        onEliminar={handleEliminar}
                        onEditar={handleEditar}
                        onNueva={handleNueva}
                    />
                )
            )}
        </Layout>
    );
};

export default EstudiantesPage;