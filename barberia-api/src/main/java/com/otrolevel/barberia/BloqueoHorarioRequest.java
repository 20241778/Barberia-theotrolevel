package com.otrolevel.barberia;
import jakarta.validation.constraints.*;
public record BloqueoHorarioRequest(@NotNull Long barberoId, @NotBlank String fecha, String horaInicio, String horaFin, @Size(max=200) String motivo) {}
