import { useState } from 'react';
import { guardarMatricula, actualizarMatricula } from '../services/matriculaService';
import './FormularioMatricula.css';

/**
 * Componente de formulario para registrar o editar una matrícula.
 *
 * @param {Object} props
 * @param {Object} props.matriculaEditar - Matrícula a editar (null si es nueva).
 * @param {Function} props.onGuardado - Función a ejecutar tras guardar exitosamente.
 * @param {Function} props.onCancelar - Función para cancelar y volver a la lista.
 */
const FormularioMatricula = ({ matriculaEditar, onGuardado, onCancelar }) => {
    const [formData, setFormData] = useState(() => {
        if (matriculaEditar) {
            return { ...matriculaEditar };
        }
        return { idEstudiante: '', idAsignatura: '', periodo: '', fechaMatricula: '', estado: 'activa' };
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
        
        if (!formData.idEstudiante || parseInt(formData.idEstudiante) <= 0) {
            nuevosErrores.idEstudiante = 'El ID del estudiante debe ser mayor a 0';
        }
        if (!formData.idAsignatura || parseInt(formData.idAsignatura) <= 0) {
            nuevosErrores.idAsignatura = 'El ID de la asignatura debe ser mayor a 0';
        }
        if (!formData.periodo.match(/^[0-9]{4}-[1-2]$/)) {
            nuevosErrores.periodo = 'El periodo debe tener el formato AAAA-1 o AAAA-2 (ej: 2026-1)';
        }
        if (!formData.fechaMatricula) {
            nuevosErrores.fechaMatricula = 'La fecha de matrícula es obligatoria';
        } else {
            const fecha = new Date(formData.fechaMatricula);
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            if (fecha > hoy) {
                nuevosErrores.fechaMatricula = 'La fecha de matrícula no puede ser futura';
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
            if (matriculaEditar) {
                await actualizarMatricula(matriculaEditar.idMatricula, formData);
            } else {
                await guardarMatricula(formData);
            }
            if (!matriculaEditar) {
                setFormData({ idEstudiante: '', idAsignatura: '', periodo: '', fechaMatricula: '', estado: 'activa' });
            }
            setErrores({});
            if (onGuardado) onGuardado();
        } catch {
            alert('Error al guardar la matrícula. Verifique que los IDs existan.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-matricula">
            <h3>{matriculaEditar ? 'Editar Matrícula' : 'Registrar Nueva Matrícula'}</h3>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Estudiante:</label>
                <input type="number" name="idEstudiante" value={formData.idEstudiante} onChange={handleChange} />
                {errores.idEstudiante && <span className="error">{errores.idEstudiante}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Asignatura:</label>
                <input type="number" name="idAsignatura" value={formData.idAsignatura} onChange={handleChange} />
                {errores.idAsignatura && <span className="error">{errores.idAsignatura}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Periodo:</label>
                <input 
                    type="text" 
                    name="periodo" 
                    placeholder="Ej: 2026-1" 
                    value={formData.periodo} 
                    onChange={handleChange} 
                    autoComplete="off" 
                />
                {errores.periodo && <span className="error">{errores.periodo}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Fecha Matrícula:</label>
                <div className="date-wrapper">
                    <input type="date" name="fechaMatricula" value={formData.fechaMatricula} onChange={handleChange} />
                    <span className="date-icon">📅</span>
                </div>
                {errores.fechaMatricula && <span className="error">{errores.fechaMatricula}</span>}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label>Estado:</label>
                <select name="estado" value={formData.estado} onChange={handleChange}>
                    <option value="activa">Activa</option>
                    <option value="cancelada">Cancelada</option>
                </select>
            </div>

            <button type="submit" className="btn-guardar" disabled={guardando}>
                {guardando ? 'Guardando...' : (matriculaEditar ? 'Actualizar Matrícula' : 'Guardar Matrícula')}
            </button>

            <button type="button" onClick={onCancelar} className="btn-volver">
                Volver a la Lista
            </button>
        </form>
    );
};

export default FormularioMatricula;