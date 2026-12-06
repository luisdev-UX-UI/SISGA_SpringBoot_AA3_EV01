import { useState } from 'react';
import { guardarEstudiante, actualizarEstudiante } from '../services/estudianteService';
import './FormularioEstudiante.css';

/**
 * Componente de formulario para registrar o editar un estudiante.
 */
const FormularioEstudiante = ({ estudianteEditar, onGuardado, onCancelar }) => {
    const [formData, setFormData] = useState(() => {
        if (estudianteEditar) {
            return { ...estudianteEditar };
        }
        return { idUsuario: '', codigoEstudiante: '', fechaIngreso: '', estado: 'activo' };
    });

    const [errores, setErrores] = useState({});
    const [guardando, setGuardando] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errores[name]) setErrores(prev => ({ ...prev, [name]: null }));
    };

    const validar = () => {
        const nuevosErrores = {};
        
        if (!formData.idUsuario || parseInt(formData.idUsuario) <= 0) {
            nuevosErrores.idUsuario = 'El ID de usuario debe ser mayor a 0';
        }
        if (!formData.codigoEstudiante.match(/^EST-[0-9]{3}$/)) {
            nuevosErrores.codigoEstudiante = 'El código debe tener el formato EST-123';
        }
        if (!formData.fechaIngreso) {
            nuevosErrores.fechaIngreso = 'La fecha de ingreso es obligatoria';
        } else {
            const fecha = new Date(formData.fechaIngreso);
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            if (fecha > hoy) {
                nuevosErrores.fechaIngreso = 'La fecha de ingreso no puede ser futura';
            }
        }
        
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validar()) return;

        setGuardando(true);
        try {
            if (estudianteEditar) {
                await actualizarEstudiante(estudianteEditar.idEstudiante, formData);
            } else {
                await guardarEstudiante(formData);
            }
            if (!estudianteEditar) {
                setFormData({ idUsuario: '', codigoEstudiante: '', fechaIngreso: '', estado: 'activo' });
            }
            setErrores({});
            if (onGuardado) onGuardado();
        } catch {
            alert('Error al guardar el estudiante. Verifique que el ID de usuario exista.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-estudiante">
            <h3>{estudianteEditar ? 'Editar Estudiante' : 'Registrar Nuevo Estudiante'}</h3>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Usuario:</label>
                <input type="number" name="idUsuario" value={formData.idUsuario} onChange={handleChange} />
                {errores.idUsuario && <span className="error">{errores.idUsuario}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Código Estudiante:</label>
                <input type="text" name="codigoEstudiante" placeholder="Ej: EST-123" value={formData.codigoEstudiante} onChange={handleChange} />
                {errores.codigoEstudiante && <span className="error">{errores.codigoEstudiante}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Fecha Ingreso:</label>
                <input type="date" name="fechaIngreso" value={formData.fechaIngreso} onChange={handleChange} />
                {errores.fechaIngreso && <span className="error">{errores.fechaIngreso}</span>}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label>Estado:</label>
                <select name="estado" value={formData.estado} onChange={handleChange}>
                    <option value="activo">Activo</option>
                    <option value="inactivo">Inactivo</option>
                </select>
            </div>

            <button type="submit" className="btn-guardar" disabled={guardando}>
                {guardando ? 'Guardando...' : (estudianteEditar ? 'Actualizar Estudiante' : 'Guardar Estudiante')}
            </button>

            <button type="button" onClick={onCancelar} className="btn-volver">
                Volver a la Lista
            </button>
        </form>
    );
};

export default FormularioEstudiante;