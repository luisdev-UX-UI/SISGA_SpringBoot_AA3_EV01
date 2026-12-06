// URL base de la API REST de Spring Boot
const API_URL = "http://localhost:8080/api/matriculas";

/**
 * Obtiene todas las matrículas desde el backend.
 * @returns {Promise<Array>} Lista de matrículas.
 */
export const obtenerMatriculas = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener las matrículas");
    return await response.json();
};

/**
 * Guarda una nueva matrícula en el backend.
 * @param {Object} matricula - Datos de la matrícula a guardar.
 * @returns {Promise<Object>} Matrícula guardada.
 */
export const guardarMatricula = async (matricula) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(matricula)
    });
    if (!response.ok) throw new Error("Error al guardar la matrícula");
    return await response.json();
};

/**
 * Elimina una matrícula por su ID.
 * @param {number} id - ID de la matrícula a eliminar.
 * @returns {Promise<boolean>} true si se eliminó correctamente.
 */
export const eliminarMatricula = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Error al eliminar la matrícula");
    return true;
};

/**
 * Actualiza una matrícula existente en el backend.
 * @param {number} id - ID de la matrícula a actualizar.
 * @param {Object} matricula - Nuevos datos de la matrícula.
 */
export const actualizarMatricula = async (id, matricula) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(matricula)
    });
    if (!response.ok) throw new Error("Error al actualizar la matrícula");
    return await response.json();
};