import { useState } from 'react';
import { guardarCalificacion, actualizarCalificacion } from '../services/calificacionService';
import './FormularioCalificacion.css';

/**
 * Componente de formulario para registrar o editar una calificación.
 *
 * @param {Object} props
 * @param {Object} props.calificacionEditar - Calificación a editar (null si es nueva).
 * @param {Function} props.onGuardado - Función a ejecutar tras guardar exitosamente.
 * @param {Function} props.onCancelar - Función para cancelar y volver a la lista.
 */
const FormularioCalificacion = ({ calificacionEditar, onGuardado, onCancelar }) => {
    const [formData, setFormData] = useState(() => {
        if (calificacionEditar) {
            return { ...calificacionEditar };
        }
        return { idMatricula: '', notaParcial1: '', notaParcial2: '', notaFinal: '', estado: 'aprobado' };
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
        
        if (!formData.idMatricula || parseInt(formData.idMatricula) <= 0) {
            nuevosErrores.idMatricula = 'El ID de matrícula debe ser mayor a 0';
        }
        
        const validarNota = (nota, nombre) => {
            const num = parseFloat(nota);
            if (nota === '' || isNaN(num)) {
                nuevosErrores[nombre] = 'La nota es obligatoria y debe ser un número';
            } else if (num < 0 || num > 5) {
                nuevosErrores[nombre] = 'La nota debe estar entre 0.0 y 5.0';
            }
        };

        validarNota(formData.notaParcial1, 'notaParcial1');
        validarNota(formData.notaParcial2, 'notaParcial2');
        validarNota(formData.notaFinal, 'notaFinal');
        
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validar()) return;

        setGuardando(true);
        try {
            if (calificacionEditar) {
                await actualizarCalificacion(calificacionEditar.idCalificacion, formData);
            } else {
                await guardarCalificacion(formData);
            }
            if (!calificacionEditar) {
                setFormData({ idMatricula: '', notaParcial1: '', notaParcial2: '', notaFinal: '', estado: 'aprobado' });
            }
            setErrores({});
            if (onGuardado) onGuardado();
        } catch {
            alert('Error al guardar la calificación. Verifique que el ID de matrícula exista.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-calificacion">
            <h3>{calificacionEditar ? 'Editar Calificación' : 'Registrar Nueva Calificación'}</h3>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Matrícula:</label>
                <input type="number" name="idMatricula" value={formData.idMatricula} onChange={handleChange} />
                {errores.idMatricula && <span className="error">{errores.idMatricula}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Nota Parcial 1:</label>
                <input type="number" step="0.01" name="notaParcial1" value={formData.notaParcial1} onChange={handleChange} />
                {errores.notaParcial1 && <span className="error">{errores.notaParcial1}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Nota Parcial 2:</label>
                <input type="number" step="0.01" name="notaParcial2" value={formData.notaParcial2} onChange={handleChange} />
                {errores.notaParcial2 && <span className="error">{errores.notaParcial2}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Nota Final:</label>
                <input type="number" step="0.01" name="notaFinal" value={formData.notaFinal} onChange={handleChange} />
                {errores.notaFinal && <span className="error">{errores.notaFinal}</span>}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label>Estado:</label>
                <select name="estado" value={formData.estado} onChange={handleChange}>
                    <option value="aprobado">Aprobado</option>
                    <option value="reprobado">Reprobado</option>
                </select>
            </div>

            <button type="submit" className="btn-guardar" disabled={guardando}>
                {guardando ? 'Guardando...' : (calificacionEditar ? 'Actualizar Calificación' : 'Guardar Calificación')}
            </button>

            <button type="button" onClick={onCancelar} className="btn-volver">
                Volver a la Lista
            </button>
        </form>
    );
};

export default FormularioCalificacion;