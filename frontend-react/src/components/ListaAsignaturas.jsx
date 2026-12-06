import './ListaAsignaturas.css';

/**
 * Componente que muestra una tabla con el listado de asignaturas.
 */
const ListaAsignaturas = ({ asignaturas, onEliminar, onEditar, onNueva }) => {
    return (
        <div className="lista-asignaturas">
            <div className="header-lista">
                <h3>Listado de Asignaturas</h3>
                <button className="btn-nueva" onClick={onNueva}>+ Nueva Asignatura</button>
            </div>

            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Docente</th>
                            <th>Código</th>
                            <th>Nombre</th>
                            <th>Créditos</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {asignaturas.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '10px' }}>
                                    No hay asignaturas registradas.
                                </td>
                            </tr>
                        ) : (
                            asignaturas.map((asig) => (
                                <tr key={asig.idAsignatura}>
                                    <td data-label="ID">{asig.idAsignatura}</td>
                                    <td data-label="Docente">{asig.idDocente}</td>
                                    <td data-label="Código">{asig.codigoAsignatura}</td>
                                    <td data-label="Nombre">{asig.nombre}</td>
                                    <td data-label="Créditos">{asig.creditos}</td>
                                    <td data-label="Acciones" style={{ textAlign: 'center' }}>
                                        <button className="btn-editar" onClick={() => onEditar(asig)}>Editar</button>
                                        <button className="btn-eliminar" onClick={() => onEliminar(asig.idAsignatura)}>Eliminar</button>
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

export default ListaAsignaturas;