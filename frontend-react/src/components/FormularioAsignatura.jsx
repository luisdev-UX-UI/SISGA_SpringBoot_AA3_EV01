import { useState } from 'react';
import { guardarAsignatura, actualizarAsignatura } from '../services/asignaturaService';
import './FormularioAsignatura.css';

/**
 * Componente de formulario para registrar o editar una asignatura.
 */
const FormularioAsignatura = ({ asignaturaEditar, onGuardado, onCancelar }) => {
    const [formData, setFormData] = useState(() => {
        if (asignaturaEditar) {
            return { ...asignaturaEditar };
        }
        return { idDocente: '', codigoAsignatura: '', nombre: '', creditos: '', descripcion: '' };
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
        
        if (!formData.idDocente || parseInt(formData.idDocente) <= 0) {
            nuevosErrores.idDocente = 'El ID del docente debe ser mayor a 0';
        }
        if (!formData.codigoAsignatura.match(/^[A-Z]{3}[0-9]{3}$/)) {
            nuevosErrores.codigoAsignatura = 'El código debe tener el formato AAA999 (ej: MAT101)';
        }
        if (!formData.nombre || formData.nombre.length > 100) {
            nuevosErrores.nombre = 'El nombre es obligatorio y no puede exceder 100 caracteres';
        }
        const creditos = parseInt(formData.creditos);
        if (isNaN(creditos) || creditos < 1 || creditos > 10) {
            nuevosErrores.creditos = 'Los créditos deben estar entre 1 y 10';
        }
        if (formData.descripcion.length > 255) {
            nuevosErrores.descripcion = 'La descripción no puede tener más de 255 caracteres';
        }
        
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validar()) return;

        setGuardando(true);
        try {
            if (asignaturaEditar) {
                await actualizarAsignatura(asignaturaEditar.idAsignatura, formData);
            } else {
                await guardarAsignatura(formData);
            }
            if (!asignaturaEditar) {
                setFormData({ idDocente: '', codigoAsignatura: '', nombre: '', creditos: '', descripcion: '' });
            }
            setErrores({});
            if (onGuardado) onGuardado();
        } catch {
            alert('Error al guardar la asignatura. Verifique que el ID de docente exista.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-asignatura">
            <h3>{asignaturaEditar ? 'Editar Asignatura' : 'Registrar Nueva Asignatura'}</h3>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Docente:</label>
                <input type="number" name="idDocente" value={formData.idDocente} onChange={handleChange} />
                {errores.idDocente && <span className="error">{errores.idDocente}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Código Asignatura:</label>
                <input type="text" name="codigoAsignatura" placeholder="Ej: MAT101" value={formData.codigoAsignatura} onChange={handleChange} />
                {errores.codigoAsignatura && <span className="error">{errores.codigoAsignatura}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Nombre:</label>
                <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} />
                {errores.nombre && <span className="error">{errores.nombre}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Créditos:</label>
                <input type="number" name="creditos" value={formData.creditos} onChange={handleChange} />
                {errores.creditos && <span className="error">{errores.creditos}</span>}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label>Descripción:</label>
                <textarea name="descripcion" rows="3" value={formData.descripcion} onChange={handleChange} />
                {errores.descripcion && <span className="error">{errores.descripcion}</span>}
            </div>

            <button type="submit" className="btn-guardar" disabled={guardando}>
                {guardando ? 'Guardando...' : (asignaturaEditar ? 'Actualizar Asignatura' : 'Guardar Asignatura')}
            </button>

            <button type="button" onClick={onCancelar} className="btn-volver">
                Volver a la Lista
            </button>
        </form>
    );
};

export default FormularioAsignatura;