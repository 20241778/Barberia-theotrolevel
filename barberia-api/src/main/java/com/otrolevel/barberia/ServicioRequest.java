package com.otrolevel.barberia;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
public record ServicioRequest(@NotNull Long barberoId, @NotBlank @Size(max=120) String nombre, @Size(max=300) String descripcion,
                              @NotNull @DecimalMin("0.0") BigDecimal precio, @NotNull @Min(5) @Max(480) Integer duracionMinutos, Boolean activo) {}
