package com.otrolevel.barberia;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "barberos")
public class Barbero {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 150)
    private String especialidad;

    @Column(name = "telefono_whatsapp", nullable = false, length = 25)
    private String telefonoWhatsapp;

    @Column(nullable = false, unique = true, length = 60)
    private String slug;

    @Column(nullable = false)
    private boolean activo;

    @JsonIgnore
    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;

    @JsonIgnore
    @Column(name = "foto_content_type", length = 50)
    private String fotoContentType;

    @JsonIgnore
    @Column(name = "foto", columnDefinition = "varbinary(max)")
    private byte[] foto;

    @Column(name = "rol", nullable = false, length = 20)
    private String rol = "BARBERO";

    @Column(name = "instagram_url", length = 255)
    private String instagramUrl;

    @Column(name = "foto_url", length = 500)
    private String fotoUrl;

    public Barbero() {
    }

    public Barbero(Long id, String nombre, String especialidad, String telefonoWhatsapp,
                   String slug, boolean activo, String passwordHash) {
        this.id = id;
        this.nombre = nombre;
        this.especialidad = especialidad;
        this.telefonoWhatsapp = telefonoWhatsapp;
        this.slug = slug;
        this.activo = activo;
        this.passwordHash = passwordHash;
        this.rol = "BARBERO";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getEspecialidad() { return especialidad; }
    public void setEspecialidad(String especialidad) { this.especialidad = especialidad; }
    public String getTelefonoWhatsapp() { return telefonoWhatsapp; }
    public void setTelefonoWhatsapp(String telefonoWhatsapp) { this.telefonoWhatsapp = telefonoWhatsapp; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public boolean isActivo() { return activo; }
    public void setActivo(boolean activo) { this.activo = activo; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getFotoContentType() { return fotoContentType; }
    public void setFotoContentType(String fotoContentType) { this.fotoContentType = fotoContentType; }
    public byte[] getFoto() { return foto; }
    public void setFoto(byte[] foto) { this.foto = foto; }
    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }
    public String getInstagramUrl() { return instagramUrl; }
    public void setInstagramUrl(String instagramUrl) { this.instagramUrl = instagramUrl; }
    public String getFotoUrl() { return fotoUrl; }
    public void setFotoUrl(String fotoUrl) { this.fotoUrl = fotoUrl; }
}
