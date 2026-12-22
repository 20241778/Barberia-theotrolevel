package com.otrolevel.barberia;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CambiarClaveRequest(
        @NotBlank(message = "La contraseña actual es obligatoria") String actual,
        @NotBlank(message = "La nueva contraseña es obligatoria")
        @Size(min = 4, message = "La nueva contraseña debe tener al menos 4 caracteres") String nueva,
        @NotBlank(message = "Confirma la nueva contraseña") String confirmacion) {
}
