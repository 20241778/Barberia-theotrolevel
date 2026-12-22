package com.otrolevel.barberia;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
@Table(name = "auditoria_admin")
public class AuditoriaAdmin {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name="fecha_hora", insertable=false, updatable=false)
    private LocalDateTime fechaHora;
    @Column(nullable=false, length=100)
    private String actor;
    @Column(nullable=false, length=80)
    private String accion;
    @Column(nullable=false, length=80)
    private String entidad;
    @Column(name="entidad_id", length=60)
    private String entidadId;
    @Column(length=1000)
    private String detalle;
    public AuditoriaAdmin() {}
    public Long getId() { return id; }
    public LocalDateTime getFechaHora() { return fechaHora; }
    public String getActor() { return actor; } public void setActor(String actor) { this.actor = actor; }
    public String getAccion() { return accion; } public void setAccion(String accion) { this.accion = accion; }
    public String getEntidad() { return entidad; } public void setEntidad(String entidad) { this.entidad = entidad; }
    public String getEntidadId() { return entidadId; } public void setEntidadId(String entidadId) { this.entidadId = entidadId; }
    public String getDetalle() { return detalle; } public void setDetalle(String detalle) { this.detalle = detalle; }
}
