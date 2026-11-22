package com.sena.sisga.controller;

import com.sena.sisga.dto.MatriculaDTO;
import com.sena.sisga.model.Matricula;
import com.sena.sisga.repository.MatriculaRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador para el módulo de Matrículas.
 * Ahora incluye validación de formularios con @Valid y BindingResult.
 */
@Controller
@RequestMapping("/matriculas")
public class MatriculaController {

    @Autowired
    private MatriculaRepository matriculaRepository;

    @GetMapping
    public String listar(Model model) {
        List<Matricula> lista = matriculaRepository.findAll();
        model.addAttribute("listaMatriculas", lista);
        return "matriculas/lista";
    }

    @GetMapping("/nuevo")
    public String mostrarFormulario(Model model) {
        model.addAttribute("matriculaDTO", new MatriculaDTO());
        return "matriculas/formulario";
    }

    /**
     * Guarda una nueva matrícula validando previamente el DTO.
     * Si hay errores de validación, vuelve al formulario con los mensajes.
     */
    @PostMapping("/guardar")
    public String guardar(@Valid @ModelAttribute MatriculaDTO dto, BindingResult result, Model model) {
        if (result.hasErrors()) {
            model.addAttribute("matriculaDTO", dto);
            return "matriculas/formulario";
        }
        Matricula mat = new Matricula(
                dto.getIdEstudiante(),
                dto.getIdAsignatura(),
                dto.getPeriodo(),
                dto.getFechaMatricula(),
                dto.getEstado()
        );
        matriculaRepository.save(mat);
        return "redirect:/matriculas";
    }

    @GetMapping("/editar/{id}")
    public String mostrarFormularioEdicion(@PathVariable int id, Model model) {
        Matricula mat = matriculaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Matrícula no encontrada: " + id));
        MatriculaDTO dto = new MatriculaDTO();
        dto.setIdEstudiante(mat.getIdEstudiante());
        dto.setIdAsignatura(mat.getIdAsignatura());
        dto.setPeriodo(mat.getPeriodo());
        dto.setFechaMatricula(mat.getFechaMatricula());
        dto.setEstado(mat.getEstado());
        model.addAttribute("matriculaDTO", dto);
        model.addAttribute("idMatricula", id);
        return "matriculas/formularioEdicion";
    }

    /**
     * Actualiza una matrícula existente validando previamente el DTO.
     * Si hay errores de validación, vuelve al formulario de edición.
     */
    @PostMapping("/actualizar/{id}")
    public String actualizar(@PathVariable int id,
                             @Valid @ModelAttribute MatriculaDTO dto,
                             BindingResult result,
                             Model model) {
        if (result.hasErrors()) {
            model.addAttribute("idMatricula", id);
            model.addAttribute("matriculaDTO", dto);
            return "matriculas/formularioEdicion";
        }
        Matricula mat = matriculaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Matrícula no encontrada: " + id));
        mat.setIdEstudiante(dto.getIdEstudiante());
        mat.setIdAsignatura(dto.getIdAsignatura());
        mat.setPeriodo(dto.getPeriodo());
        mat.setFechaMatricula(dto.getFechaMatricula());
        mat.setEstado(dto.getEstado());
        matriculaRepository.save(mat);
        return "redirect:/matriculas";
    }

    @GetMapping("/eliminar/{id}")
    public String eliminar(@PathVariable int id) {
        matriculaRepository.deleteById(id);
        return "redirect:/matriculas";
    }
}