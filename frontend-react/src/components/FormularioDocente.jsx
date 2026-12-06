import { useState } from 'react';
import { guardarDocente, actualizarDocente } from '../services/docenteService';
import './FormularioDocente.css';

/**
 * Componente de formulario para registrar o editar un docente.
 */
const FormularioDocente = ({ docenteEditar, onGuardado, onCancelar }) => {
    const [formData, setFormData] = useState(() => {
        if (docenteEditar) {
            return { ...docenteEditar };
        }
        return { idUsuario: '', codigoDocente: '', especialidad: '', fechaContratacion: '' };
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
        if (!formData.codigoDocente.match(/^DOC-[0-9]{3}$/)) {
            nuevosErrores.codigoDocente = 'El código debe tener el formato DOC-123';
        }
        if (!formData.especialidad || formData.especialidad.length > 100) {
            nuevosErrores.especialidad = 'La especialidad es obligatoria y no puede exceder 100 caracteres';
        }
        if (!formData.fechaContratacion) {
            nuevosErrores.fechaContratacion = 'La fecha de contratación es obligatoria';
        } else {
            const fecha = new Date(formData.fechaContratacion);
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            if (fecha > hoy) {
                nuevosErrores.fechaContratacion = 'La fecha de contratación no puede ser futura';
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
            if (docenteEditar) {
                await actualizarDocente(docenteEditar.idDocente, formData);
            } else {
                await guardarDocente(formData);
            }
            if (!docenteEditar) {
                setFormData({ idUsuario: '', codigoDocente: '', especialidad: '', fechaContratacion: '' });
            }
            setErrores({});
            if (onGuardado) onGuardado();
        } catch {
            alert('Error al guardar el docente. Verifique que el ID de usuario exista.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="formulario-docente">
            <h3>{docenteEditar ? 'Editar Docente' : 'Registrar Nuevo Docente'}</h3>

            <div style={{ marginBottom: '15px' }}>
                <label>ID Usuario:</label>
                <input type="number" name="idUsuario" value={formData.idUsuario} onChange={handleChange} />
                {errores.idUsuario && <span className="error">{errores.idUsuario}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Código Docente:</label>
                <input type="text" name="codigoDocente" placeholder="Ej: DOC-123" value={formData.codigoDocente} onChange={handleChange} />
                {errores.codigoDocente && <span className="error">{errores.codigoDocente}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
                <label>Especialidad:</label>
                <input type="text" name="especialidad" value={formData.especialidad} onChange={handleChange} />
                {errores.especialidad && <span className="error">{errores.especialidad}</span>}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label>Fecha Contratación:</label>
                <input type="date" name="fechaContratacion" value={formData.fechaContratacion} onChange={handleChange} />
                {errores.fechaContratacion && <span className="error">{errores.fechaContratacion}</span>}
            </div>

            <button type="submit" className="btn-guardar" disabled={guardando}>
                {guardando ? 'Guardando...' : (docenteEditar ? 'Actualizar Docente' : 'Guardar Docente')}
            </button>

            <button type="button" onClick={onCancelar} className="btn-volver">
                Volver a la Lista
            </button>
        </form>
    );
};

export default FormularioDocente;