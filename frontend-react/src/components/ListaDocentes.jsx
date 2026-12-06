import './ListaDocentes.css';

/**
 * Componente que muestra una tabla con el listado de docentes.
 */
const ListaDocentes = ({ docentes, onEliminar, onEditar, onNueva }) => {
    return (
        <div className="lista-docentes">
            <div className="header-lista">
                <h3>Listado de Docentes</h3>
                <button className="btn-nueva" onClick={onNueva}>+ Nuevo Docente</button>
            </div>

            <div className="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Usuario</th>
                            <th>Código</th>
                            <th>Especialidad</th>
                            <th>Fecha Contratación</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {docentes.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '10px' }}>
                                    No hay docentes registrados.
                                </td>
                            </tr>
                        ) : (
                            docentes.map((doc) => (
                                <tr key={doc.idDocente}>
                                    <td data-label="ID">{doc.idDocente}</td>
                                    <td data-label="Usuario">{doc.idUsuario}</td>
                                    <td data-label="Código">{doc.codigoDocente}</td>
                                    <td data-label="Especialidad">{doc.especialidad}</td>
                                    <td data-label="Fecha Contratación">{doc.fechaContratacion}</td>
                                    <td data-label="Acciones" style={{ textAlign: 'center' }}>
                                        <button className="btn-editar" onClick={() => onEditar(doc)}>Editar</button>
                                        <button className="btn-eliminar" onClick={() => onEliminar(doc.idDocente)}>Eliminar</button>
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

export default ListaDocentes;