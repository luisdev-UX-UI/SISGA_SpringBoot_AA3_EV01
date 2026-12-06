import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import FormularioDocente from '../components/FormularioDocente';
import ListaDocentes from '../components/ListaDocentes';
import { obtenerDocentes, eliminarDocente } from '../services/docenteService';

const DocentesPage = () => {
    const [docentes, setDocentes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [docenteEditar, setDocenteEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        let ignore = false;
        const cargarDocentes = async () => {
            try {
                const data = await obtenerDocentes();
                if (!ignore) setDocentes(data);
            } catch {
                if (!ignore) console.error("Error al cargar los docentes");
            } finally {
                if (!ignore) setCargando(false);
            }
        };
        cargarDocentes();
        return () => { ignore = true; };
    }, []);

    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de eliminar este docente?")) {
            try {
                await eliminarDocente(id);
                const data = await obtenerDocentes();
                setDocentes(data);
            } catch {
                alert("Error al eliminar el docente");
            }
        }
    };

    const handleGuardado = () => {
        setDocenteEditar(null);
        setMostrarFormulario(false);
        const recargar = async () => {
            const data = await obtenerDocentes();
            setDocentes(data);
        };
        recargar();
    };

    const handleNueva = () => {
        setDocenteEditar(null);
        setMostrarFormulario(true);
    };

    const handleEditar = (doc) => {
        setDocenteEditar(doc);
        setMostrarFormulario(true);
    };

    return (
        <Layout titulo="Gestión de Docentes">
            {mostrarFormulario ? (
                <FormularioDocente
                    key={docenteEditar ? `edit-${docenteEditar.idDocente}` : 'nuevo'}
                    docenteEditar={docenteEditar}
                    onGuardado={handleGuardado}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                cargando ? (
                    <p style={{ textAlign: 'center' }}>Cargando docentes...</p>
                ) : (
                    <ListaDocentes
                        docentes={docentes}
                        onEliminar={handleEliminar}
                        onEditar={handleEditar}
                        onNueva={handleNueva}
                    />
                )
            )}
        </Layout>
    );
};

export default DocentesPage;