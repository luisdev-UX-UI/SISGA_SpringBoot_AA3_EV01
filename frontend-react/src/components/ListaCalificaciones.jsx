import './ListaCalificaciones.css';

/**
 * Componente que muestra una tabla con el listado de calificaciones.
 *
 * @param {Object} props
 * @param {Array} props.calificaciones - Lista de calificaciones.
 * @param {Function} props.onEliminar - Función para eliminar.
 * @param {Function} props.onEditar - Función para editar.
 * @param {Function} props.onNueva - Función para mostrar el formulario de nueva calificación.
 */
const ListaCalificaciones = ({ calificaciones, onEliminar, onEditar, onNueva }) => {
    return (
        <div className="lista-calificaciones">
            <div className="header-lista">
                <h3>Listado de Calificaciones</h3>
                <button className="btn-nueva" onClick={onNueva}>+ Nueva Calificación</button>
            </div>

            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Matrícula</th>
                            <th>Parcial 1</th>
                            <th>Parcial 2</th>
                            <th>Nota Final</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {calificaciones.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '10px' }}>
                                    No hay calificaciones registradas.
                                </td>
                            </tr>
                        ) : (
                            calificaciones.map((cal) => (
                                <tr key={cal.idCalificacion}>
                                    <td data-label="ID">{cal.idCalificacion}</td>
                                    <td data-label="Matrícula">{cal.idMatricula}</td>
                                    <td data-label="Parcial 1">{cal.notaParcial1}</td>
                                    <td data-label="Parcial 2">{cal.notaParcial2}</td>
                                    <td data-label="Nota Final">{cal.notaFinal}</td>
                                    <td data-label="Estado">{cal.estado}</td>
                                    <td data-label="Acciones" style={{ textAlign: 'center' }}>
                                        <button className="btn-editar" onClick={() => onEditar(cal)}>Editar</button>
                                        <button className="btn-eliminar" onClick={() => onEliminar(cal.idCalificacion)}>Eliminar</button>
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

export default ListaCalificaciones;