 const API_URL = "http://localhost:8080/api/calificaciones";

/**
 * Obtiene todas las calificaciones desde el backend.
 * @returns {Promise<Array>} Lista de calificaciones.
 */
export const obtenerCalificaciones = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener las calificaciones");
    return await response.json();
};

/**
 * Guarda una nueva calificación en el backend.
 * @param {Object} calificacion - Datos de la calificación a guardar.
 * @returns {Promise<Object>} Calificación guardada.
 */
export const guardarCalificacion = async (calificacion) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(calificacion)
    });
    if (!response.ok) throw new Error("Error al guardar la calificación");
    return await response.json();
};

/**
 * Actualiza una calificación existente en el backend.
 * @param {number} id - ID de la calificación a actualizar.
 * @param {Object} calificacion - Nuevos datos de la calificación.
 * @returns {Promise<Object>} Calificación actualizada.
 */
export const actualizarCalificacion = async (id, calificacion) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(calificacion)
    });
    if (!response.ok) throw new Error("Error al actualizar la calificación");
    return await response.json();
};

/**
 * Elimina una calificación por su ID.
 * @param {number} id - ID de la calificación a eliminar.
 * @returns {Promise<boolean>} true si se eliminó correctamente.
 */
export const eliminarCalificacion = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar la calificación");
    return true;
};