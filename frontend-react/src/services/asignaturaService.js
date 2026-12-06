const API_URL = "http://localhost:8080/api/asignaturas";

export const obtenerAsignaturas = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener las asignaturas");
    return await response.json();
};

export const guardarAsignatura = async (asignatura) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(asignatura)
    });
    if (!response.ok) throw new Error("Error al guardar la asignatura");
    return await response.json();
};

export const actualizarAsignatura = async (id, asignatura) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(asignatura)
    });
    if (!response.ok) throw new Error("Error al actualizar la asignatura");
    return await response.json();
};

export const eliminarAsignatura = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar la asignatura");
    return true;
};