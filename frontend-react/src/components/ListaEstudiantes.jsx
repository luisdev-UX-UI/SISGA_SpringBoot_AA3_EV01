import './ListaEstudiantes.css';

/**
 * Componente que muestra una tabla con el listado de estudiantes.
 */
const ListaEstudiantes = ({ estudiantes, onEliminar, onEditar, onNueva }) => {
    return (
        <div className="lista-estudiantes">
            <div className="header-lista">
                <h3>Listado de Estudiantes</h3>
                <button className="btn-nueva" onClick={onNueva}>+ Nuevo Estudiante</button>
            </div>

            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Usuario</th>
                            <th>Código</th>
                            <th>Fecha Ingreso</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {estudiantes.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '10px' }}>
                                    No hay estudiantes registrados.
                                </td>
                            </tr>
                        ) : (
                            estudiantes.map((est) => (
                                <tr key={est.idEstudiante}>
                                    <td data-label="ID">{est.idEstudiante}</td>
                                    <td data-label="Usuario">{est.idUsuario}</td>
                                    <td data-label="Código">{est.codigoEstudiante}</td>
                                    <td data-label="Fecha Ingreso">{est.fechaIngreso}</td>
                                    <td data-label="Estado">{est.estado}</td>
                                    <td data-label="Acciones" style={{ textAlign: 'center' }}>
                                        <button className="btn-editar" onClick={() => onEditar(est)}>Editar</button>
                                        <button className="btn-eliminar" onClick={() => onEliminar(est.idEstudiante)}>Eliminar</button>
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

export default ListaEstudiantes;