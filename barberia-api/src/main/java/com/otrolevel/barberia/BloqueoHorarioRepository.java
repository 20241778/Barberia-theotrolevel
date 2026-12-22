package com.otrolevel.barberia;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
public interface BloqueoHorarioRepository extends JpaRepository<BloqueoHorario, Long> {
    List<BloqueoHorario> findByBarberoIdAndFechaOrderByHoraInicioAsc(Long barberoId, LocalDate fecha);
    List<BloqueoHorario> findByBarberoIdOrderByFechaDescHoraInicioAsc(Long barberoId);
}
