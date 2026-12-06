const API_URL = "http://localhost:8080/api/estudiantes";

export const obtenerEstudiantes = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener los estudiantes");
    return await response.json();
};

export const guardarEstudiante = async (estudiante) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(estudiante)
    });
    if (!response.ok) throw new Error("Error al guardar el estudiante");
    return await response.json();
};

export const actualizarEstudiante = async (id, estudiante) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(estudiante)
    });
    if (!response.ok) throw new Error("Error al actualizar el estudiante");
    return await response.json();
};

export const eliminarEstudiante = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar el estudiante");
    return true;
};