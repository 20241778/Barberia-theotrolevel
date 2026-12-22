package com.otrolevel.barberia;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface AuditoriaAdminRepository extends JpaRepository<AuditoriaAdmin, Long> {
    List<AuditoriaAdmin> findTop200ByOrderByFechaHoraDesc();
}
