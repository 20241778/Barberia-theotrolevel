package com.otrolevel.barberia;

public record AdminBarberoDTO(
        Long id,
        String nombre,
        String slug,
        String especialidad,
        String telefonoWhatsapp,
        String instagramUrl,
        String fotoUrl,
        boolean activo,
        String rol
) {
    public static AdminBarberoDTO from(Barbero b) {
        return new AdminBarberoDTO(
                b.getId(),
                b.getNombre(),
                b.getSlug(),
                b.getEspecialidad(),
                b.getTelefonoWhatsapp(),
                b.getInstagramUrl(),
                b.getFotoUrl(),
                b.isActivo(),
                b.getRol()
        );
    }
}
