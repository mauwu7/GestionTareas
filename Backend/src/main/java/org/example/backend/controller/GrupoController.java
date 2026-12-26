package org.example.backend.controller;


import jakarta.validation.Valid;
import org.example.backend.DTO.UserDTO;

import org.example.backend.model.Grupo;
import org.example.backend.model.Usuario;
import org.example.backend.security.UsuarioDetails;
import org.example.backend.service.impl.EmpleadorServiceImpl;
import org.example.backend.service.impl.GrupoServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.example.backend.security.UsuarioDetails;

@RestController
@RequestMapping("/grupo")
public class GrupoController {

    private final GrupoServiceImpl grupoServiceimpl;
    private final EmpleadorServiceImpl empleadorServiceimpl;

    @Autowired
    public GrupoController(GrupoServiceImpl grupoServiceimpl, EmpleadorServiceImpl empleadorServiceimpl){
        this.empleadorServiceimpl = empleadorServiceimpl;
        this.grupoServiceimpl = grupoServiceimpl;
    }

    @GetMapping
    ResponseEntity<?> getGrupos(Authentication authentication) throws Exception{
        try{
            return new ResponseEntity<>(empleadorServiceimpl.gruposEmpleador((UsuarioDetails) authentication.getPrincipal()), HttpStatus.FOUND);
        }catch (Exception e){
            throw new Exception("Ocurrio algun error en el servicio o metodo");
        }
    }

    @PostMapping("/agregar/{id}")
    ResponseEntity<Grupo> agregarGrupo(@PathVariable Long id, @RequestBody @Valid Grupo grupo){
        Grupo grupo1 = empleadorServiceimpl.agregarGrupo(grupo, id);
        return new ResponseEntity<>(grupo1, HttpStatus.CREATED);
    }

    @PostMapping("/agregarEmp/{id}")
    ResponseEntity<UserDTO> agregarEmpleadoGrupo(@PathVariable Long id, @RequestBody UserDTO userDTO){
        return new ResponseEntity<>(grupoServiceimpl.agregarEmpleadoGrupo(id, userDTO), HttpStatus.CREATED);
    }

}
