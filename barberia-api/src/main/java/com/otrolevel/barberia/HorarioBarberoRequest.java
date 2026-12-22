package com.otrolevel.barberia;
import jakarta.validation.constraints.*;
public record HorarioBarberoRequest(@NotNull Long barberoId, @NotNull @Min(1) @Max(7) Integer diaSemana,
                                    @NotBlank String horaInicio, @NotBlank String horaFin, Boolean activo) {}
