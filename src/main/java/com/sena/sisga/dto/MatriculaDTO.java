package com.sena.sisga.dto;

import org.springframework.format.annotation.DateTimeFormat;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

/**
 * DTO para el formulario de Matrícula.
 * aqui se incluyen validaciones de Bean Validation para garantizar la integridad
 * de los datos antes de persistirlos en la base de datos.
 */
public class MatriculaDTO {

    @NotNull(message = "El ID del estudiante es obligatorio")
    @Min(value = 1, message = "El ID del estudiante debe ser mayor a 0")
    private int idEstudiante;

    @NotNull(message = "El ID de la asignatura es obligatorio")
    @Min(value = 1, message = "El ID de la asignatura debe ser mayor a 0")
    private int idAsignatura;

    @NotBlank(message = "El periodo es obligatorio")
    @Pattern(regexp = "[0-9]{4}-[1-2]", message = "El periodo debe tener el formato AAAA-1 o AAAA-2 (ej: 2026-1)")
    private String periodo;

    @NotNull(message = "La fecha de matrícula es obligatoria")
    @PastOrPresent(message = "La fecha de matrícula no puede ser futura")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    private LocalDate fechaMatricula;

    @NotBlank(message = "El estado es obligatorio")
    @Pattern(regexp = "activa|cancelada", message = "El estado debe ser 'activa' o 'cancelada'")
    private String estado;

    // Getters y Setters
    public int getIdEstudiante() { return idEstudiante; }
    public void setIdEstudiante(int idEstudiante) { this.idEstudiante = idEstudiante; }

    public int getIdAsignatura() { return idAsignatura; }
    public void setIdAsignatura(int idAsignatura) { this.idAsignatura = idAsignatura; }

    public String getPeriodo() { return periodo; }
    public void setPeriodo(String periodo) { this.periodo = periodo; }

    public LocalDate getFechaMatricula() { return fechaMatricula; }
    public void setFechaMatricula(LocalDate fechaMatricula) { this.fechaMatricula = fechaMatricula; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}