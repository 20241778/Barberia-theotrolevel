package com.otrolevel.barberia;
import jakarta.persistence.*;
@Entity
@Table(name = "catalogo_cortes")
public class CatalogoCorte {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name="barbero_id", nullable=false)
    private Long barberoId;
    @Column(nullable=false, length=120)
    private String nombre;
    @Column(length=300)
    private String descripcion;
    @Column(name="imagen_url", length=500)
    private String imagenUrl;
    @Column(nullable=false)
    private Integer orden = 1;
    @Column(nullable=false)
    private boolean activo = true;
    public CatalogoCorte() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getBarberoId() { return barberoId; }
    public void setBarberoId(Long barberoId) { this.barberoId = barberoId; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getImagenUrl() { return imagenUrl; }
    public void setImagenUrl(String imagenUrl) { this.imagenUrl = imagenUrl; }
    public Integer getOrden() { return orden; }
    public void setOrden(Integer orden) { this.orden = orden; }
    public boolean isActivo() { return activo; }
    public void setActivo(boolean activo) { this.activo = activo; }
}
