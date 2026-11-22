package com.sena.sisga.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/**
 * DTO para el formulario de Calificación.
 * Se incluyen validaciones de Bean Validation para garantizar que las notas
 * estén en el rango permitido (0.0 a 5.0) y que el estado sea coherente.
 */
public class CalificacionDTO {

    @NotNull(message = "El ID de matrícula es obligatorio")
    @Min(value = 1, message = "El ID de matrícula debe ser mayor a 0")
    private int idMatricula;

    @NotNull(message = "La nota parcial 1 es obligatoria")
    @DecimalMin(value = "0.0", message = "La nota parcial 1 no puede ser menor a 0.0")
    @DecimalMax(value = "5.0", message = "La nota parcial 1 no puede ser mayor a 5.0")
    private BigDecimal notaParcial1;

    @NotNull(message = "La nota parcial 2 es obligatoria")
    @DecimalMin(value = "0.0", message = "La nota parcial 2 no puede ser menor a 0.0")
    @DecimalMax(value = "5.0", message = "La nota parcial 2 no puede ser mayor a 5.0")
    private BigDecimal notaParcial2;

    @NotNull(message = "La nota final es obligatoria")
    @DecimalMin(value = "0.0", message = "La nota final no puede ser menor a 0.0")
    @DecimalMax(value = "5.0", message = "La nota final no puede ser mayor a 5.0")
    private BigDecimal notaFinal;

    @NotBlank(message = "El estado es obligatorio")
    @Pattern(regexp = "aprobado|reprobado", message = "El estado debe ser 'aprobado' o 'reprobado'")
    private String estado;

    // Getters y Setters
    public int getIdMatricula() { return idMatricula; }
    public void setIdMatricula(int idMatricula) { this.idMatricula = idMatricula; }

    public BigDecimal getNotaParcial1() { return notaParcial1; }
    public void setNotaParcial1(BigDecimal notaParcial1) { this.notaParcial1 = notaParcial1; }

    public BigDecimal getNotaParcial2() { return notaParcial2; }
    public void setNotaParcial2(BigDecimal notaParcial2) { this.notaParcial2 = notaParcial2; }

    public BigDecimal getNotaFinal() { return notaFinal; }
    public void setNotaFinal(BigDecimal notaFinal) { this.notaFinal = notaFinal; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}