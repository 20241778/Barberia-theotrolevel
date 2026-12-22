package com.otrolevel.barberia;
public record BloqueoHorarioDTO(Long id, Long barberoId, String barberoNombre, String fecha, String horaInicio, String horaFin, String motivo) {
    public static BloqueoHorarioDTO from(BloqueoHorario b, String barberoNombre) {
        return new BloqueoHorarioDTO(b.getId(), b.getBarberoId(), barberoNombre,
                b.getFecha() == null ? null : b.getFecha().toString(),
                b.getHoraInicio() == null ? null : b.getHoraInicio().toString(),
                b.getHoraFin() == null ? null : b.getHoraFin().toString(),
                b.getMotivo());
    }
}
