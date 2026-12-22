package com.otrolevel.barberia;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "El barbero es obligatorio") String slug,
        @NotBlank(message = "La contraseña es obligatoria") String password) {
}
