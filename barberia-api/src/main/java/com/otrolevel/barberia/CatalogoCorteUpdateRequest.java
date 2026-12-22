package com.otrolevel.barberia;
import jakarta.validation.constraints.*;
public record CatalogoCorteUpdateRequest(@NotBlank @Size(max=120) String nombre, @Size(max=300) String descripcion, @Min(1) @Max(999) Integer orden, Boolean activo) {}
