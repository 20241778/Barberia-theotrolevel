package com.otrolevel.barberia;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
@Service
public class AuditoriaAdminService {
    private final AuditoriaAdminRepository repo;
    public AuditoriaAdminService(AuditoriaAdminRepository repo) { this.repo = repo; }
    @Transactional
    public void registrar(String actor, String accion, String entidad, String entidadId, String detalle) {
        AuditoriaAdmin a = new AuditoriaAdmin();
        a.setActor((actor == null || actor.isBlank()) ? "admin" : actor.trim());
        a.setAccion(valor(accion, 80));
        a.setEntidad(valor(entidad, 80));
        a.setEntidadId(entidadId == null ? null : valor(entidadId, 60));
        a.setDetalle(detalle == null ? null : valor(detalle, 1000));
        repo.save(a);
    }
    private String valor(String v, int max) {
        String s = v == null ? "" : v.trim();
        if (s.length() > max) s = s.substring(0, max);
        return s;
    }
}
