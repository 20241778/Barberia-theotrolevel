package com.otrolevel.barberia;
import jakarta.persistence.*;
import java.time.LocalTime;
@Entity
@Table(name = "horarios_barbero")
public class HorarioBarbero {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name="barbero_id", nullable=false)
    private Long barberoId;
    @Column(name="dia_semana", nullable=false)
    private Integer diaSemana; // 1=Lunes..7=Domingo ISO
    @Column(name="hora_inicio", nullable=false)
    private LocalTime horaInicio;
    @Column(name="hora_fin", nullable=false)
    private LocalTime horaFin;
    @Column(nullable=false)
    private boolean activo = true;
    public HorarioBarbero() {}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public Long getBarberoId() { return barberoId; } public void setBarberoId(Long barberoId) { this.barberoId = barberoId; }
    public Integer getDiaSemana() { return diaSemana; } public void setDiaSemana(Integer diaSemana) { this.diaSemana = diaSemana; }
    public LocalTime getHoraInicio() { return horaInicio; } public void setHoraInicio(LocalTime horaInicio) { this.horaInicio = horaInicio; }
    public LocalTime getHoraFin() { return horaFin; } public void setHoraFin(LocalTime horaFin) { this.horaFin = horaFin; }
    public boolean isActivo() { return activo; } public void setActivo(boolean activo) { this.activo = activo; }
}
