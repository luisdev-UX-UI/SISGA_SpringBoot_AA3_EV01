package com.sena.sisga.dto;

import jakarta.validation.constraints.*;

/**
 * DTO para el formulario de Asignatura.
 * Incluye validaciones de Bean Validation para garantizar la integridad
 * de los datos antes de persistirlos en la base de datos.
 */
public class AsignaturaDTO {

    @NotNull(message = "El ID del docente es obligatorio")
    @Min(value = 1, message = "El ID del docente debe ser mayor a 0")
    private int idDocente;

    @NotBlank(message = "El código de la asignatura es obligatorio")
    @Pattern(regexp = "[A-Z]{3}[0-9]{3}", message = "El código debe tener el formato AAA999 (ej: MAT101)")
    private String codigoAsignatura;

    @NotBlank(message = "El nombre de la asignatura es obligatorio")
    @Size(max = 100, message = "El nombre no puede tener más de 100 caracteres")
    private String nombre;

    @NotNull(message = "Los créditos son obligatorios")
    @Min(value = 1, message = "Los créditos deben ser al menos 1")
    @Max(value = 10, message = "Los créditos no pueden ser más de 10")
    private int creditos;

    @Size(max = 255, message = "La descripción no puede tener más de 255 caracteres")
    private String descripcion;

    // Getters y Setters
    public int getIdDocente() { return idDocente; }
    public void setIdDocente(int idDocente) { this.idDocente = idDocente; }

    public String getCodigoAsignatura() { return codigoAsignatura; }
    public void setCodigoAsignatura(String codigoAsignatura) { this.codigoAsignatura = codigoAsignatura; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public int getCreditos() { return creditos; }
    public void setCreditos(int creditos) { this.creditos = creditos; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
}