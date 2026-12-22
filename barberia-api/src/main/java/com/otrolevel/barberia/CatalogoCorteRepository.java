package com.otrolevel.barberia;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface CatalogoCorteRepository extends JpaRepository<CatalogoCorte, Long> {
    List<CatalogoCorte> findByBarberoIdOrderByOrdenAscIdAsc(Long barberoId);
    List<CatalogoCorte> findByBarberoIdAndActivoTrueOrderByOrdenAscIdAsc(Long barberoId);
}
