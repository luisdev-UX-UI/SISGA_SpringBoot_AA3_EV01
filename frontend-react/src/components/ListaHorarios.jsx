import './ListaHorarios.css';

/**
 * Componente que muestra una tabla con el listado de horarios.
 */
const ListaHorarios = ({ horarios, onEliminar, onEditar, onNueva }) => {
    return (
        <div className="lista-horarios">
            <div className="header-lista">
                <h3>Listado de Horarios</h3>
                <button className="btn-nueva" onClick={onNueva}>+ Nuevo Horario</button>
            </div>

            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Asignatura</th>
                            <th>Día</th>
                            <th>Hora Inicio</th>
                            <th>Hora Fin</th>
                            <th>Aula</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {horarios.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '10px' }}>
                                    No hay horarios registrados.
                                </td>
                            </tr>
                        ) : (
                            horarios.map((hor) => (
                                <tr key={hor.idHorario}>
                                    <td data-label="ID">{hor.idHorario}</td>
                                    <td data-label="Asignatura">{hor.idAsignatura}</td>
                                    <td data-label="Día">{hor.diaSemana}</td>
                                    <td data-label="Hora Inicio">{hor.horaInicio}</td>
                                    <td data-label="Hora Fin">{hor.horaFin}</td>
                                    <td data-label="Aula">{hor.aula}</td>
                                    <td data-label="Acciones" style={{ textAlign: 'center' }}>
                                        <button className="btn-editar" onClick={() => onEditar(hor)}>Editar</button>
                                        <button className="btn-eliminar" onClick={() => onEliminar(hor.idHorario)}>Eliminar</button>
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

export default ListaHorarios;