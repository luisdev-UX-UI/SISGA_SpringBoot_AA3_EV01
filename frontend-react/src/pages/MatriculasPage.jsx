import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import FormularioMatricula from '../components/FormularioMatricula';
import ListaMatriculas from '../components/ListaMatriculas';
import { obtenerMatriculas, eliminarMatricula } from '../services/matriculaService';

const MatriculasPage = () => {
    const [matriculas, setMatriculas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [matriculaEditar, setMatriculaEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        let ignore = false;
        const cargarMatriculas = async () => {
            try {
                const data = await obtenerMatriculas();
                if (!ignore) setMatriculas(data);
            } catch {
                if (!ignore) console.error("Error al cargar las matrículas");
            } finally {
                if (!ignore) setCargando(false);
            }
        };
        cargarMatriculas();
        return () => { ignore = true; };
    }, []);

    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de eliminar esta matrícula?")) {
            try {
                await eliminarMatricula(id);
                const data = await obtenerMatriculas();
                setMatriculas(data);
            } catch {
                alert("Error al eliminar la matrícula");
            }
        }
    };

    const handleGuardado = () => {
        setMatriculaEditar(null);
        setMostrarFormulario(false);
        const recargar = async () => {
            const data = await obtenerMatriculas();
            setMatriculas(data);
        };
        recargar();
    };

    const handleNueva = () => {
        setMatriculaEditar(null);
        setMostrarFormulario(true);
    };

    const handleEditar = (mat) => {
        setMatriculaEditar(mat);
        setMostrarFormulario(true);
    };

    return (
        <Layout titulo="Gestión de Matrículas">
            {mostrarFormulario ? (
                <FormularioMatricula
                    key={matriculaEditar ? `edit-${matriculaEditar.idMatricula}` : 'nuevo'}
                    matriculaEditar={matriculaEditar}
                    onGuardado={handleGuardado}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                cargando ? (
                    <p style={{ textAlign: 'center' }}>Cargando matrículas...</p>
                ) : (
                    <ListaMatriculas
                        matriculas={matriculas}
                        onEliminar={handleEliminar}
                        onEditar={handleEditar}
                        onNueva={handleNueva}
                    />
                )
            )}
        </Layout>
    );
};

export default MatriculasPage;