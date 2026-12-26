package org.example.backend.DTO;

import org.example.backend.model.Empleado;

public class EmpleadoDTO {
    private String email;
    private String username;
    private String name;

    public EmpleadoDTO(String email, String username, String name) {
        this.email = email;
        this.username = username;
        this.name = name;
    }
    public EmpleadoDTO(){}

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
