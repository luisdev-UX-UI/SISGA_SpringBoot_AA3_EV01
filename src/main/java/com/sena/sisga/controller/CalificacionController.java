package com.sena.sisga.controller;

import com.sena.sisga.dto.CalificacionDTO;
import com.sena.sisga.model.Calificacion;
import com.sena.sisga.repository.CalificacionRepository;
import com.sena.sisga.repository.MatriculaRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador para el módulo de Calificaciones.
 * Incluye validación de formularios con @Valid y verificación de que
 * la matrícula exista antes de guardar la calificación.
 */
@Controller
@RequestMapping("/calificaciones")
public class CalificacionController {

    @Autowired
    private CalificacionRepository calificacionRepository;

    @Autowired
    private MatriculaRepository matriculaRepository;

    @GetMapping
    public String listar(Model model) {
        List<Calificacion> lista = calificacionRepository.findAll();
        model.addAttribute("listaCalificaciones", lista);
        return "calificaciones/lista";
    }

    @GetMapping("/nuevo")
    public String mostrarFormulario(Model model) {
        model.addAttribute("calificacionDTO", new CalificacionDTO());
        return "calificaciones/formulario";
    }

    /**
     * Guarda una nueva calificación validando el DTO y verificando
     * que la matrícula exista.
     */
    @PostMapping("/guardar")
    public String guardar(@Valid @ModelAttribute CalificacionDTO dto,
                          BindingResult result,
                          Model model) {
        // 1. Validaciones de Bean Validation (notas, estado, etc.)
        if (result.hasErrors()) {
            model.addAttribute("calificacionDTO", dto);
            return "calificaciones/formulario";
        }

        // 2. Regla de negocio: la matrícula debe existir
        if (!matriculaRepository.existsById(dto.getIdMatricula())) {
            model.addAttribute("error", "La matrícula con ID " + dto.getIdMatricula() + " no existe.");
            model.addAttribute("calificacionDTO", dto);
            return "calificaciones/formulario";
        }

        // 3. Guardar
        Calificacion cal = new Calificacion(
                dto.getIdMatricula(),
                dto.getNotaParcial1(),
                dto.getNotaParcial2(),
                dto.getNotaFinal(),
                dto.getEstado()
        );
        calificacionRepository.save(cal);
        return "redirect:/calificaciones";
    }

    @GetMapping("/editar/{id}")
    public String mostrarFormularioEdicion(@PathVariable int id, Model model) {
        Calificacion cal = calificacionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Calificación no encontrada: " + id));
        CalificacionDTO dto = new CalificacionDTO();
        dto.setIdMatricula(cal.getIdMatricula());
        dto.setNotaParcial1(cal.getNotaParcial1());
        dto.setNotaParcial2(cal.getNotaParcial2());
        dto.setNotaFinal(cal.getNotaFinal());
        dto.setEstado(cal.getEstado());
        model.addAttribute("calificacionDTO", dto);
        model.addAttribute("idCalificacion", id);
        return "calificaciones/formularioEdicion";
    }

    /**
     * Actualiza una calificación existente validando el DTO.
     */
    @PostMapping("/actualizar/{id}")
    public String actualizar(@PathVariable int id,
                             @Valid @ModelAttribute CalificacionDTO dto,
                             BindingResult result,
                             Model model) {
        if (result.hasErrors()) {
            model.addAttribute("idCalificacion", id);
            model.addAttribute("calificacionDTO", dto);
            return "calificaciones/formularioEdicion";
        }

        // Regla de negocio: la matrícula debe existir
        if (!matriculaRepository.existsById(dto.getIdMatricula())) {
            model.addAttribute("error", "La matrícula con ID " + dto.getIdMatricula() + " no existe.");
            model.addAttribute("calificacionDTO", dto);
            model.addAttribute("idCalificacion", id);
            return "calificaciones/formularioEdicion";
        }

        Calificacion cal = calificacionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Calificación no encontrada: " + id));
        cal.setIdMatricula(dto.getIdMatricula());
        cal.setNotaParcial1(dto.getNotaParcial1());
        cal.setNotaParcial2(dto.getNotaParcial2());
        cal.setNotaFinal(dto.getNotaFinal());
        cal.setEstado(dto.getEstado());
        calificacionRepository.save(cal);
        return "redirect:/calificaciones";
    }

    @GetMapping("/eliminar/{id}")
    public String eliminar(@PathVariable int id) {
        calificacionRepository.deleteById(id);
        return "redirect:/calificaciones";
    }
}