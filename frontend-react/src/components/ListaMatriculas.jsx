import './ListaMatriculas.css';
/**
 * Componente que muestra una tabla con el listado de matrículas.
 *
 * @param {Object} props
 * @param {Array} props.matriculas - Lista de matrículas.
 * @param {Function} props.onEliminar - Función para eliminar.
 * @param {Function} props.onEditar - Función para editar.
 * @param {Function} props.onNueva - Función para mostrar el formulario de nueva matrícula.
 */
// src/components/ListaMatriculas.jsx

import './ListaMatriculas.css';

const ListaMatriculas = ({ matriculas, onEliminar, onEditar, onNueva }) => {
    return (
        <div className="lista-matriculas">
            <div className="header-lista">
                <h3>Listado de Matrículas</h3>
                <button className="btn-nueva" onClick={onNueva}>+ Nueva Matrícula</button>
            </div>

            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Estudiante</th>
                            <th>Asignatura</th>
                            <th>Periodo</th>
                            <th>Fecha</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {matriculas.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '10px' }}>
                                    No hay matrículas registradas.
                                </td>
                            </tr>
                        ) : (
                            matriculas.map((mat) => (
                                <tr key={mat.idMatricula}>
                                    {/* Añadimos data-label a cada celda */}
                                    <td data-label="ID">{mat.idMatricula}</td>
                                    <td data-label="Estudiante">{mat.idEstudiante}</td>
                                    <td data-label="Asignatura">{mat.idAsignatura}</td>
                                    <td data-label="Periodo">{mat.periodo}</td>
                                    <td data-label="Fecha">{mat.fechaMatricula}</td>
                                    <td data-label="Estado">{mat.estado}</td>
                                    <td data-label="Acciones" style={{ textAlign: 'center' }}>
                                        <button className="btn-editar" onClick={() => onEditar(mat)}>Editar</button>
                                        <button className="btn-eliminar" onClick={() => onEliminar(mat.idMatricula)}>Eliminar</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ListaMatriculas;