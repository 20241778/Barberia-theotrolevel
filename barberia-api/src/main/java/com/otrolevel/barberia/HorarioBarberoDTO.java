package com.otrolevel.barberia;
import jakarta.validation.constraints.*;
public record HorarioBarberoDTO(Long id, Long barberoId, String barberoNombre, Integer diaSemana, String horaInicio, String horaFin, boolean activo) {
    public static HorarioBarberoDTO from(HorarioBarbero h, String barberoNombre) {
        return new HorarioBarberoDTO(h.getId(), h.getBarberoId(), barberoNombre, h.getDiaSemana(),
                h.getHoraInicio() == null ? null : h.getHoraInicio().toString(),
                h.getHoraFin() == null ? null : h.getHoraFin().toString(), h.isActivo());
    }
}
