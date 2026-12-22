package com.otrolevel.barberia;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface CitaRepository extends JpaRepository<Cita, Long> {

    @Query("""
            SELECT c FROM Cita c
            WHERE (:barberoId IS NULL OR c.barberoId = :barberoId)
              AND (:estado IS NULL OR :estado = '' OR UPPER(c.estado) = UPPER(:estado))
              AND (:cliente IS NULL OR :cliente = '' OR LOWER(c.clienteNombre) LIKE LOWER(CONCAT('%', :cliente, '%')))
            ORDER BY c.fechaHora ASC
            """)
    List<Cita> buscarConFiltros(
            @Param("barberoId") Long barberoId,
            @Param("estado") String estado,
            @Param("cliente") String cliente
    );

    @Query("""
            SELECT COUNT(c) > 0 FROM Cita c
            WHERE c.barberoId = :barberoId
              AND c.fechaHora = :fechaHora
              AND UPPER(c.estado) <> 'CANCELADA'
              AND (:excluirId IS NULL OR c.id <> :excluirId)
            """)
    boolean existeChoqueHorario(
            @Param("barberoId") Long barberoId,
            @Param("fechaHora") LocalDateTime fechaHora,
            @Param("excluirId") Long excluirId
    );

    @Query("""
            SELECT COUNT(c) > 0 FROM Cita c
            WHERE REPLACE(REPLACE(TRIM(c.clienteTelefono), '-', ''), ' ', '') = :telefonoNormalizado
              AND (:excluirId IS NULL OR c.id <> :excluirId)
            """)
    boolean existeTelefono(
            @Param("telefonoNormalizado") String telefonoNormalizado,
            @Param("excluirId") Long excluirId
    );

    @Query("""
            SELECT COUNT(c) > 0 FROM Cita c
            WHERE REPLACE(REPLACE(TRIM(c.clienteTelefono), '-', ''), ' ', '') = :telefonoNormalizado
              AND UPPER(c.estado) IN ('PENDIENTE', 'CONFIRMADA')
              AND (:excluirId IS NULL OR c.id <> :excluirId)
            """)
    boolean existeCitaActivaPorTelefono(
            @Param("telefonoNormalizado") String telefonoNormalizado,
            @Param("excluirId") Long excluirId
    );

    @Query("""
            SELECT c.fechaHora FROM Cita c
            WHERE c.barberoId = :barberoId
              AND c.fechaHora >= :inicio
              AND c.fechaHora < :fin
              AND UPPER(c.estado) <> 'CANCELADA'
            ORDER BY c.fechaHora ASC
            """)
    List<LocalDateTime> buscarFechasOcupadas(
            @Param("barberoId") Long barberoId,
            @Param("inicio") LocalDateTime inicio,
            @Param("fin") LocalDateTime fin
    );

    @Query("""
            SELECT c FROM Cita c
            WHERE REPLACE(REPLACE(TRIM(c.clienteTelefono), '-', ''), ' ', '') = :telefonoNormalizado
              AND c.codigoConsulta = :codigo
            ORDER BY c.fechaHora DESC
            """)
    List<Cita> buscarPorTelefonoYCodigo(
            @Param("telefonoNormalizado") String telefonoNormalizado,
            @Param("codigo") String codigo
    );

    @Query("""
            SELECT c FROM Cita c
            WHERE REPLACE(REPLACE(TRIM(c.clienteTelefono), '-', ''), ' ', '') = :telefonoNormalizado
            ORDER BY c.fechaHora DESC
            """)
    List<Cita> buscarPorTelefono(@Param("telefonoNormalizado") String telefonoNormalizado);

    @Query("SELECT COUNT(c) > 0 FROM Cita c WHERE c.codigoConsulta = :codigo")
    boolean existeCodigo(@Param("codigo") String codigo);

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
            UPDATE Cita c
            SET c.estado = 'CANCELADA'
            WHERE c.fechaHora < :ahora
              AND UPPER(c.estado) IN ('PENDIENTE', 'CONFIRMADA')
            """)
    int cancelarVencidas(@Param("ahora") LocalDateTime ahora);
}
