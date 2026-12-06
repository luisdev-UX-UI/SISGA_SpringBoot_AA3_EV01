const API_URL = "http://localhost:8080/api/horarios";

export const obtenerHorarios = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener los horarios");
    return await response.json();
};

export const guardarHorario = async (horario) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(horario)
    });
    if (!response.ok) throw new Error("Error al guardar el horario");
    return await response.json();
};

export const actualizarHorario = async (id, horario) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(horario)
    });
    if (!response.ok) throw new Error("Error al actualizar el horario");
    return await response.json();
};

export const eliminarHorario = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar el horario");
    return true;
};