const API_URL = "http://localhost:8080/api/docentes";

export const obtenerDocentes = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener los docentes");
    return await response.json();
};

export const guardarDocente = async (docente) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(docente)
    });
    if (!response.ok) throw new Error("Error al guardar el docente");
    return await response.json();
};

export const actualizarDocente = async (id, docente) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(docente)
    });
    if (!response.ok) throw new Error("Error al actualizar el docente");
    return await response.json();
};

export const eliminarDocente = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar el docente");
    return true;
};