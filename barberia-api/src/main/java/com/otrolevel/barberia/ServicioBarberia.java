package com.otrolevel.barberia;
import jakarta.persistence.*;
import java.math.BigDecimal;
@Entity
@Table(name = "servicios")
public class ServicioBarberia {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name="barbero_id", nullable=false)
    private Long barberoId;
    @Column(nullable=false, length=120)
    private String nombre;
    @Column(length=300)
    private String descripcion;
    @Column(nullable=false, precision=10, scale=2)
    private BigDecimal precio = BigDecimal.ZERO;
    @Column(name="duracion_minutos", nullable=false)
    private Integer duracionMinutos = 30;
    @Column(nullable=false)
    private boolean activo = true;
    public ServicioBarberia() {}
    public Long getId() { return id; } public void setId(Long id) { this.id = id; }
    public Long getBarberoId() { return barberoId; } public void setBarberoId(Long barberoId) { this.barberoId = barberoId; }
    public String getNombre() { return nombre; } public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; } public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public BigDecimal getPrecio() { return precio; } public void setPrecio(BigDecimal precio) { this.precio = precio; }
    public Integer getDuracionMinutos() { return duracionMinutos; } public void setDuracionMinutos(Integer duracionMinutos) { this.duracionMinutos = duracionMinutos; }
    public boolean isActivo() { return activo; } public void setActivo(boolean activo) { this.activo = activo; }
}
