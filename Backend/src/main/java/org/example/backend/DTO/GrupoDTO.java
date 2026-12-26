package org.example.backend.DTO;

import org.example.backend.model.Grupo;

import java.util.ArrayList;
import java.util.List;

public class GrupoDTO {
    private String nombreGrupo;
    private String descripcionGrupo;
    private List<EmpleadoDTO> miembros;

    public GrupoDTO(String nombreGrupo, String descripcionGrupo) {
        this.nombreGrupo = nombreGrupo;
        this.descripcionGrupo = descripcionGrupo;
        miembros = new ArrayList<>();
    }

    public GrupoDTO(){}

    public String getNombreGrupo() {
        return nombreGrupo;
    }

    public void setNombreGrupo(String nombreGrupo) {
        this.nombreGrupo = nombreGrupo;
    }

    public String getDescripcionGrupo() {
        return descripcionGrupo;
    }

    public void setDescripcionGrupo(String descripcionGrupo) {
        this.descripcionGrupo = descripcionGrupo;
    }

    public List<EmpleadoDTO> getMiembros() {
        return miembros;
    }

    public void setMiembros(List<EmpleadoDTO> miembros) {
        this.miembros = miembros;
    }
}
