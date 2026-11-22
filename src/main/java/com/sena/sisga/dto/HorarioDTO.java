package com.sena.sisga.dto;

import jakarta.validation.constraints.*;
import org.springframework.format.annotation.DateTimeFormat;
import java.time.LocalTime;

/**
 * DTO para el formulario de Horario.
 * Incluye validaciones de Bean Validation para garantizar que el día sea válido,
 * las horas sean obligatorias y el aula no exceda la longitud permitida.
 *
 * @author Luis Rodrigo Enriquez Olaya
 * @version 2.0
 */
public class HorarioDTO {

    @NotNull(message = "El ID de asignatura es obligatorio")
    @Min(value = 1, message = "El ID de asignatura debe ser mayor a 0")
    private int idAsignatura;

    @NotBlank(message = "El día de la semana es obligatorio")
    @Pattern(
            regexp = "LUNES|MARTES|MIERCOLES|JUEVES|VIERNES|SABADO",
            message = "Día inválido. Debe ser LUNES, MARTES, MIERCOLES, JUEVES, VIERNES o SABADO"
    )
    private String diaSemana;

    @NotNull(message = "La hora de inicio es obligatoria")
    @DateTimeFormat(pattern = "HH:mm")
    private LocalTime horaInicio;

    @NotNull(message = "La hora de fin es obligatoria")
    @DateTimeFormat(pattern = "HH:mm")
    private LocalTime horaFin;

    @Size(max = 20, message = "El aula no puede tener más de 20 caracteres")
    private String aula;

    // Getters y Setters
    public int getIdAsignatura() { return idAsignatura; }
    public void setIdAsignatura(int idAsignatura) { this.idAsignatura = idAsignatura; }

    public String getDiaSemana() { return diaSemana; }
    public void setDiaSemana(String diaSemana) { this.diaSemana = diaSemana; }

    public LocalTime getHoraInicio() { return horaInicio; }
    public void setHoraInicio(LocalTime horaInicio) { this.horaInicio = horaInicio; }

    public LocalTime getHoraFin() { return horaFin; }
    public void setHoraFin(LocalTime horaFin) { this.horaFin = horaFin; }

    public String getAula() { return aula; }
    public void setAula(String aula) { this.aula = aula; }
}