package com.otrolevel.barberia;
import java.time.LocalDateTime;
public record AuditoriaDTO(Long id, LocalDateTime fechaHora, String actor, String accion, String entidad, String entidadId, String detalle) {
    public static AuditoriaDTO from(AuditoriaAdmin a) {
        return new AuditoriaDTO(a.getId(), a.getFechaHora(), a.getActor(), a.getAccion(), a.getEntidad(), a.getEntidadId(), a.getDetalle());
    }
}
