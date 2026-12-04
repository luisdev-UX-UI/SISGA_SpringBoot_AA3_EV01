package com.sena.sisga.controller;

import com.sena.sisga.dto.EstudianteDTO;
import com.sena.sisga.model.Estudiante;
import com.sena.sisga.repository.EstudianteRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador para el módulo de Estudiantes.
 * Incluye validación de formularios con @Valid y BindingResult.
 */
@Controller
@RequestMapping("/estudiantes")
public class EstudianteController {

    @Autowired
    private EstudianteRepository estudianteRepository;

    @GetMapping
    public String listar(Model model) {
        List<Estudiante> lista = estudianteRepository.findAll();
        model.addAttribute("listaEstudiantes", lista);
        return "estudiantes/lista";
    }

    @GetMapping("/nuevo")
    public String mostrarFormulario(Model model) {
        model.addAttribute("estudianteDTO", new EstudianteDTO());
        return "estudiantes/formulario";
    }

    @PostMapping("/guardar")
    public String guardar(@Valid @ModelAttribute EstudianteDTO dto, BindingResult result, Model model) {
        if (result.hasErrors()) {
            model.addAttribute("estudianteDTO", dto);
            return "estudiantes/formulario";
        }
        Estudiante est = new Estudiante(
                dto.getIdUsuario(),
                dto.getCodigoEstudiante(),
                dto.getFechaIngreso(),
                dto.getEstado()
        );
        estudianteRepository.save(est);
        return "redirect:/estudiantes";
    }

    @GetMapping("/editar/{id}")
    public String mostrarFormularioEdicion(@PathVariable int id, Model model) {
        Estudiante est = estudianteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Estudiante no encontrado: " + id));
        EstudianteDTO dto = new EstudianteDTO();
        dto.setIdUsuario(est.getIdUsuario());
        dto.setCodigoEstudiante(est.getCodigoEstudiante());
        dto.setFechaIngreso(est.getFechaIngreso());
        dto.setEstado(est.getEstado());
        model.addAttribute("estudianteDTO", dto);
        model.addAttribute("idEstudiante", id);
        return "estudiantes/formularioEdicion";
    }

    @PostMapping("/actualizar/{id}")
    public String actualizar(@PathVariable int id,
                             @Valid @ModelAttribute EstudianteDTO dto,
                             BindingResult result,
                             Model model) {
        if (result.hasErrors()) {
            model.addAttribute("idEstudiante", id);
            model.addAttribute("estudianteDTO", dto);
            return "estudiantes/formularioEdicion";
        }
        Estudiante est = estudianteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Estudiante no encontrado: " + id));
        est.setIdUsuario(dto.getIdUsuario());
        est.setCodigoEstudiante(dto.getCodigoEstudiante());
        est.setFechaIngreso(dto.getFechaIngreso());
        est.setEstado(dto.getEstado());
        estudianteRepository.save(est);
        return "redirect:/estudiantes";
    }

    @GetMapping("/eliminar/{id}")
    public String eliminar(@PathVariable int id) {
        estudianteRepository.deleteById(id);
        return "redirect:/estudiantes";
    }
}