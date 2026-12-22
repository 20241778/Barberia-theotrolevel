package com.otrolevel.barberia;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
public interface HorarioBarberoRepository extends JpaRepository<HorarioBarbero, Long> {
    List<HorarioBarbero> findByBarberoIdOrderByDiaSemanaAsc(Long barberoId);
    Optional<HorarioBarbero> findByBarberoIdAndDiaSemana(Long barberoId, Integer diaSemana);
}
