package com.sena.sisga.controller;

import com.sena.sisga.dto.HorarioDTO;
import com.sena.sisga.model.Horario;
import com.sena.sisga.repository.HorarioRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador para el módulo de Horarios.
 * Incluye validación de formularios con @Valid y la regla de negocio
 * de que la hora de fin debe ser mayor que la hora de inicio.
 */
@Controller
@RequestMapping("/horarios")
public class HorarioController {

    @Autowired
    private HorarioRepository horarioRepository;

    @GetMapping
    public String listar(Model model) {
        List<Horario> lista = horarioRepository.findAll();
        model.addAttribute("listaHorarios", lista);
        return "horarios/lista";
    }

    @GetMapping("/nuevo")
    public String mostrarFormulario(Model model) {
        model.addAttribute("horarioDTO", new HorarioDTO());
        return "horarios/formulario";
    }

    /**
     * Guarda un nuevo horario validando el DTO y la regla de negocio
     * de que la hora de fin sea mayor que la hora de inicio.
     */
    @PostMapping("/guardar")
    public String guardar(@Valid @ModelAttribute HorarioDTO dto,
                          BindingResult result,
                          Model model) {
        // 1. Validaciones de Bean Validation (día, horas, aula)
        if (result.hasErrors()) {
            model.addAttribute("horarioDTO", dto);
            return "horarios/formulario";
        }

        // 2. Regla de negocio: hora fin > hora inicio
        if (dto.getHoraFin().isBefore(dto.getHoraInicio()) || dto.getHoraFin().equals(dto.getHoraInicio())) {
            model.addAttribute("error", "La hora de fin debe ser mayor que la hora de inicio.");
            model.addAttribute("horarioDTO", dto);
            return "horarios/formulario";
        }

        // 3. Guardar
        Horario hor = new Horario(
                dto.getIdAsignatura(),
                dto.getDiaSemana(),
                dto.getHoraInicio(),
                dto.getHoraFin(),
                dto.getAula()
        );
        horarioRepository.save(hor);
        return "redirect:/horarios";
    }

    @GetMapping("/editar/{id}")
    public String mostrarFormularioEdicion(@PathVariable int id, Model model) {
        Horario hor = horarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Horario no encontrado: " + id));
        HorarioDTO dto = new HorarioDTO();
        dto.setIdAsignatura(hor.getIdAsignatura());
        dto.setDiaSemana(hor.getDiaSemana());
        dto.setHoraInicio(hor.getHoraInicio());
        dto.setHoraFin(hor.getHoraFin());
        dto.setAula(hor.getAula());
        model.addAttribute("horarioDTO", dto);
        model.addAttribute("idHorario", id);
        return "horarios/formularioEdicion";
    }

    /**
     * Actualiza un horario existente validando el DTO y la regla de negocio.
     */
    @PostMapping("/actualizar/{id}")
    public String actualizar(@PathVariable int id,
                             @Valid @ModelAttribute HorarioDTO dto,
                             BindingResult result,
                             Model model) {
        if (result.hasErrors()) {
            model.addAttribute("idHorario", id);
            model.addAttribute("horarioDTO", dto);
            return "horarios/formularioEdicion";
        }

        // Regla de negocio: hora fin > hora inicio
        if (dto.getHoraFin().isBefore(dto.getHoraInicio()) || dto.getHoraFin().equals(dto.getHoraInicio())) {
            model.addAttribute("error", "La hora de fin debe ser mayor que la hora de inicio.");
            model.addAttribute("horarioDTO", dto);
            model.addAttribute("idHorario", id);
            return "horarios/formularioEdicion";
        }

        Horario hor = horarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Horario no encontrado: " + id));
        hor.setIdAsignatura(dto.getIdAsignatura());
        hor.setDiaSemana(dto.getDiaSemana());
        hor.setHoraInicio(dto.getHoraInicio());
        hor.setHoraFin(dto.getHoraFin());
        hor.setAula(dto.getAula());
        horarioRepository.save(hor);
        return "redirect:/horarios";
    }

    @GetMapping("/eliminar/{id}")
    public String eliminar(@PathVariable int id) {
        horarioRepository.deleteById(id);
        return "redirect:/horarios";
    }
}