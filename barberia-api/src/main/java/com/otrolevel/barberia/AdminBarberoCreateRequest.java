package com.otrolevel.barberia;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AdminBarberoCreateRequest(
        @NotBlank @Size(max = 100) String nombre,
        @NotBlank @Size(max = 60) String slug,
        @NotBlank @Size(min = 4, max = 100) String password,
        @Size(max = 150) String especialidad,
        @NotBlank @Size(max = 25) String telefonoWhatsapp,
        @Size(max = 255) String instagramUrl,
        @Size(max = 500) String fotoUrl,
        Boolean activo
) {}
