package com.otrolevel.barberia;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ServicioBarberiaRepository extends JpaRepository<ServicioBarberia, Long> {
    List<ServicioBarberia> findByBarberoIdOrderByIdAsc(Long barberoId);
    List<ServicioBarberia> findByBarberoIdAndActivoTrueOrderByIdAsc(Long barberoId);
}
