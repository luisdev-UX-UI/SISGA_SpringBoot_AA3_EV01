import { useState } from 'react';
import { guardarHorario, actualizarHorario } from '../services/horarioService';
import './FormularioHorario.css';

/**
 * Componente de formulario para registrar o editar un horario.
 */
const FormularioHorario = ({ horarioEditar, onGuardado, onCancelar }) => {
    const [formData, setFormData] = useState(() => {
        if (horarioEditar) {
            return { ...horarioEditar };
        }
        return { idAsignatura: '', diaSemana: 'LUNES', horaInicio: '', horaFin: '', aula: '' };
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
        
        if (!formData.idAsignatura || parseInt(formData.idAsignatura) <= 0) {
            nuevosErrores.idAsignatura = 'El ID de la asignatura debe ser mayor a 0';
        }
        if (!formData.horaInicio) {
            nuevosErrores.horaInicio = 'La hora de inicio es obligatoria';
        }
        if (!formData.horaFin) {
            nuevosErrores.horaFin = 'La hora de fin es obligatoria';
        } else if (formData.horaInicio && formData.horaFin <= formData.horaInicio) {
            nuevosErrores.horaFin = 'La hora de fin debe ser mayor a la hora de inicio';
        }
        if (formData.aula.length > 20) {
            nuevosErrores.aula = 'El aula no puede tener más de 20 caracteres';
        }
        
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validar()) return;

        setGuardando(true);
        try {
            if (horarioEditar) {
                await actualizarHorario(horarioEditar.idHorario, formData);
            } else {
                await guardarHorario(formData);
            }
            if (!horarioEditar) {
                setFormData({ idAsignatura: '', diaSemana: 'LUNES', horaInicio: '', horaFin: '', aula: '' });
            }
            setErrores({});
            if (onGuardado) onGuardado();
        } catch {
            alert('Error al guardar el horario. Verifique que el ID de asignatura exista.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-horario">
            <h3>{horarioEditar ? 'Editar Horario' : 'Registrar Nuevo Horario'}</h3>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Asignatura:</label>
                <input type="number" name="idAsignatura" value={formData.idAsignatura} onChange={handleChange} />
                {errores.idAsignatura && <span className="error">{errores.idAsignatura}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Día de la Semana:</label>
                <select name="diaSemana" value={formData.diaSemana} onChange={handleChange}>
                    <option value="LUNES">Lunes</option>
                    <option value="MARTES">Martes</option>
                    <option value="MIERCOLES">Miércoles</option>
                    <option value="JUEVES">Jueves</option>
                    <option value="VIERNES">Viernes</option>
                    <option value="SABADO">Sábado</option>
                </select>
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Hora Inicio:</label>
                <input type="time" name="horaInicio" value={formData.horaInicio} onChange={handleChange} />
                {errores.horaInicio && <span className="error">{errores.horaInicio}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Hora Fin:</label>
                <input type="time" name="horaFin" value={formData.horaFin} onChange={handleChange} />
                {errores.horaFin && <span className="error">{errores.horaFin}</span>}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label>Aula:</label>
                <input type="text" name="aula" value={formData.aula} onChange={handleChange} />
                {errores.aula && <span className="error">{errores.aula}</span>}
            </div>

            <button type="submit" className="btn-guardar" disabled={guardando}>
                {guardando ? 'Guardando...' : (horarioEditar ? 'Actualizar Horario' : 'Guardar Horario')}
            </button>

            <button type="button" onClick={onCancelar} className="btn-volver">
                Volver a la Lista
            </button>
        </form>
    );
};

export default FormularioHorario;