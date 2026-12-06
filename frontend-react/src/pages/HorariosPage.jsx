import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import FormularioHorario from '../components/FormularioHorario';
import ListaHorarios from '../components/ListaHorarios';
import { obtenerHorarios, eliminarHorario } from '../services/horarioService';

const HorariosPage = () => {
    const [horarios, setHorarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [horarioEditar, setHorarioEditar] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        let ignore = false;
        const cargarHorarios = async () => {
            try {
                const data = await obtenerHorarios();
                if (!ignore) setHorarios(data);
            } catch {
                if (!ignore) console.error("Error al cargar los horarios");
            } finally {
                if (!ignore) setCargando(false);
            }
        };
        cargarHorarios();
        return () => { ignore = true; };
    }, []);

    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de eliminar este horario?")) {
            try {
                await eliminarHorario(id);
                const data = await obtenerHorarios();
                setHorarios(data);
            } catch {
                alert("Error al eliminar el horario");
            }
        }
    };

    const handleGuardado = () => {
        setHorarioEditar(null);
        setMostrarFormulario(false);
        const recargar = async () => {
            const data = await obtenerHorarios();
            setHorarios(data);
        };
        recargar();
    };

    const handleNueva = () => {
        setHorarioEditar(null);
        setMostrarFormulario(true);
    };

    const handleEditar = (hor) => {
        setHorarioEditar(hor);
        setMostrarFormulario(true);
    };

    return (
        <Layout titulo="Gestión de Horarios">
            {mostrarFormulario ? (
                <FormularioHorario
                    key={horarioEditar ? `edit-${horarioEditar.idHorario}` : 'nuevo'}
                    horarioEditar={horarioEditar}
                    onGuardado={handleGuardado}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                cargando ? (
                    <p style={{ textAlign: 'center' }}>Cargando horarios...</p>
                ) : (
                    <ListaHorarios
                        horarios={horarios}
                        onEliminar={handleEliminar}
                        onEditar={handleEditar}
                        onNueva={handleNueva}
                    />
                )
            )}
        </Layout>
    );
};

export default HorariosPage;