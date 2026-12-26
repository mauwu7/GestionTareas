package org.example.backend.service;



import org.example.backend.DTO.GrupoDTO;
import org.example.backend.model.Empleador;
import org.example.backend.model.Grupo;
import org.example.backend.model.Tarea;
import org.example.backend.security.UsuarioDetails;

import java.util.List;

public interface EmpleadorService {

    Empleador registrarEmpleador(Empleador empleador);

    List<GrupoDTO> gruposEmpleador(UsuarioDetails usuarioDetails);

    Grupo agregarGrupo(Grupo grupo, Long id);

    Tarea agregarTarea(Tarea tarea, Long id);



}
