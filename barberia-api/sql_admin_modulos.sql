/* SQL idempotente - Modulos admin (catalogo, servicios, horarios, auditoria, ingresos)
   BD: OtroLevelBarberiaDB */
USE [OtroLevelBarberiaDB];
GO

IF OBJECT_ID(N'dbo.catalogo_cortes', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.catalogo_cortes (
        id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        barbero_id BIGINT NOT NULL,
        nombre NVARCHAR(120) NOT NULL,
        descripcion NVARCHAR(300) NULL,
        imagen_url NVARCHAR(500) NULL,
        orden INT NOT NULL CONSTRAINT DF_catalogo_cortes_orden DEFAULT(1),
        activo BIT NOT NULL CONSTRAINT DF_catalogo_cortes_activo DEFAULT(1),
        CONSTRAINT FK_catalogo_cortes_barbero FOREIGN KEY (barbero_id) REFERENCES dbo.barberos(id)
    );
    CREATE INDEX IX_catalogo_cortes_barbero ON dbo.catalogo_cortes(barbero_id, orden);
END
GO

IF OBJECT_ID(N'dbo.servicios', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.servicios (
        id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        barbero_id BIGINT NOT NULL,
        nombre NVARCHAR(120) NOT NULL,
        descripcion NVARCHAR(300) NULL,
        precio DECIMAL(10,2) NOT NULL CONSTRAINT DF_servicios_precio DEFAULT(0),
        duracion_minutos INT NOT NULL CONSTRAINT DF_servicios_duracion DEFAULT(30),
        activo BIT NOT NULL CONSTRAINT DF_servicios_activo DEFAULT(1),
        CONSTRAINT FK_servicios_barbero FOREIGN KEY (barbero_id) REFERENCES dbo.barberos(id)
    );
    CREATE INDEX IX_servicios_barbero ON dbo.servicios(barbero_id, activo);
END
GO

IF OBJECT_ID(N'dbo.horarios_barbero', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.horarios_barbero (
        id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        barbero_id BIGINT NOT NULL,
        dia_semana TINYINT NOT NULL, /* 1=Lunes ... 7=Domingo (ISO) */
        hora_inicio TIME NOT NULL,
        hora_fin TIME NOT NULL,
        activo BIT NOT NULL CONSTRAINT DF_horarios_barbero_activo DEFAULT(1),
        CONSTRAINT FK_horarios_barbero FOREIGN KEY (barbero_id) REFERENCES dbo.barberos(id),
        CONSTRAINT UQ_horarios_barbero_dia UNIQUE (barbero_id, dia_semana)
    );
END
GO

IF OBJECT_ID(N'dbo.bloqueos_horario', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.bloqueos_horario (
        id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        barbero_id BIGINT NOT NULL,
        fecha DATE NOT NULL,
        hora_inicio TIME NULL,
        hora_fin TIME NULL,
        motivo NVARCHAR(200) NULL,
        CONSTRAINT FK_bloqueos_horario_barbero FOREIGN KEY (barbero_id) REFERENCES dbo.barberos(id)
    );
    CREATE INDEX IX_bloqueos_horario_barbero_fecha ON dbo.bloqueos_horario(barbero_id, fecha);
END
GO

IF OBJECT_ID(N'dbo.auditoria_admin', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.auditoria_admin (
        id BIGINT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        fecha_hora DATETIME2 NOT NULL CONSTRAINT DF_auditoria_admin_fecha DEFAULT(SYSDATETIME()),
        actor NVARCHAR(100) NOT NULL,
        accion NVARCHAR(80) NOT NULL,
        entidad NVARCHAR(80) NOT NULL,
        entidad_id NVARCHAR(60) NULL,
        detalle NVARCHAR(1000) NULL
    );
    CREATE INDEX IX_auditoria_admin_fecha ON dbo.auditoria_admin(fecha_hora DESC);
END
GO

IF COL_LENGTH('dbo.citas', 'precio_cita') IS NULL
BEGIN
    ALTER TABLE dbo.citas ADD precio_cita DECIMAL(10,2) NULL;
END
GO

/* Semilla catálogo (solo si tabla está vacía) */
IF OBJECT_ID(N'dbo.catalogo_cortes', N'U') IS NOT NULL AND NOT EXISTS (SELECT 1 FROM dbo.catalogo_cortes)
BEGIN
    INSERT INTO dbo.catalogo_cortes (barbero_id, nombre, descripcion, imagen_url, orden, activo)
    SELECT b.id, v.nombre, v.descripcion, v.imagen_url, v.orden, 1
    FROM (VALUES
        ('angel-daniel-bp', N'Corte Completo', N'Corte completo con acabado limpio y detalle profesional.', N'/catalogo/angel-daniel-bp-1.jpg', 1),
        ('angel-daniel-bp', N'Mid Fade', N'Degradado limpio con transición marcada y acabado a navaja.', N'/catalogo/angel-daniel-bp-2.jpg', 2),
        ('angel-daniel-bp', N'Low Fade', N'Degradado bajo pegado al contorno con transición suave.', N'/catalogo/angel-daniel-bp-3.jpg', 3),
        ('angel-daniel-bp', N'Blowout', N'Degradado con volumen en la parte superior y contornos limpios.', N'/catalogo/angel-daniel-bp-4.jpg', 4),
        ('angel-daniel-bp', N'Fade Taper', N'Degradado en patillas y nuca manteniendo el largo superior.', N'/catalogo/angel-daniel-bp-5.jpg', 5),
        ('angel-daniel-bp', N'Cerquillo y Barba', N'Perfilado de cerquillo y arreglo completo de barba con navaja.', N'/catalogo/angel-daniel-bp-6.jpg', 6),
        ('angel-daniel-bp', N'Cerquillo', N'Marcado y limpieza de frente y contornos.', N'/catalogo/angel-daniel-bp-7.jpg', 7),
        ('angel-daniel-bp', N'Cejas', N'Limpieza y perfilado definido de cejas.', N'/catalogo/angel-daniel-bp-8.jpg', 8),
        ('angel-daniel-bp', N'Diseños Adicionales', N'Diseños o líneas extra personalizadas en el corte.', N'/catalogo/angel-daniel-bp-9.jpg', 9),
        ('angel-daniel-bp', N'Diseños Complejos', N'Diseños o líneas extra personalizadas en el corte.', N'/catalogo/angel-daniel-bp-10.jpg', 10),
        ('juanfry-buret', N'Corte Completo', N'Corte completo con acabado limpio y detalle profesional.', N'/catalogo/juanfry-buret-1.jpeg', 1),
        ('juanfry-buret', N'Blow Out', N'Degradado con volumen en la parte superior y contornos limpios.', N'/catalogo/juanfry-buret-2.jpeg', 2),
        ('juanfry-buret', N'Mid Fade', N'Degradado a media altura con transición suave y prolija.', N'/catalogo/juanfry-buret-3.jpeg', 3),
        ('juanfry-buret', N'High Fade', N'Degradado alto con contraste marcado y acabado limpio.', N'/catalogo/juanfry-buret-4.jpeg', 4),
        ('juanfry-buret', N'Taper Fade', N'Degradado limpio con transición definida y acabado a navaja.', N'/catalogo/juanfry-buret-5.jpeg', 5),
        ('juanfry-buret', N'Barba y Cerquillo', N'Arreglo de barba y perfilado de cerquillo con navaja.', N'/catalogo/juanfry-buret-6.jpeg', 6),
        ('juanfry-buret', N'Cerquillo', N'Marcado y limpieza de frente y contornos.', N'/catalogo/juanfry-buret-7.jpeg', 7),
        ('juanfry-buret', N'Diseños Sencillos', N'Limpieza y perfilado definido de cejas.', N'/catalogo/juanfry-buret-8.jpeg', 8),
        ('juanfry-buret', N'Diseños Adicionales', N'Diseños o líneas extra personalizadas en el corte.', N'/catalogo/juanfry-buret-9.jpeg', 9),
        ('juanfry-buret', N'Diseños Complejos', N'Diseños o líneas extra personalizadas en el corte.', N'/catalogo/juanfry-buret-10.jpeg', 10)
    ) v(slug, nombre, descripcion, imagen_url, orden)
    JOIN dbo.barberos b ON b.slug = v.slug;
END
GO

/* Semilla servicios (solo si tabla está vacía) */
IF OBJECT_ID(N'dbo.servicios', N'U') IS NOT NULL AND NOT EXISTS (SELECT 1 FROM dbo.servicios)
BEGIN
    INSERT INTO dbo.servicios (barbero_id, nombre, descripcion, precio, duracion_minutos, activo)
    SELECT b.id, v.nombre, v.descripcion, v.precio, v.duracion, 1
    FROM (VALUES
        ('angel-daniel-bp', N'Corte Completo', N'Corte completo con acabado limpio y detalle profesional.', 500.00, 45),
        ('angel-daniel-bp', N'Mid Fade', N'Degradado limpio con transición marcada y acabado a navaja.', 500.00, 45),
        ('angel-daniel-bp', N'Low Fade', N'Degradado bajo pegado al contorno con transición suave.', 500.00, 45),
        ('angel-daniel-bp', N'Blowout', N'Degradado con volumen en la parte superior y contornos limpios.', 550.00, 45),
        ('angel-daniel-bp', N'Fade Taper', N'Degradado en patillas y nuca manteniendo el largo superior.', 450.00, 40),
        ('angel-daniel-bp', N'Cerquillo y Barba', N'Perfilado de cerquillo y arreglo completo de barba con navaja.', 350.00, 30),
        ('angel-daniel-bp', N'Cerquillo', N'Marcado y limpieza de frente y contornos.', 150.00, 15),
        ('angel-daniel-bp', N'Cejas', N'Limpieza y perfilado definido de cejas.', 150.00, 15),
        ('angel-daniel-bp', N'Diseños Adicionales', N'Diseños o líneas extra personalizadas en el corte.', 200.00, 20),
        ('angel-daniel-bp', N'Diseños Complejos', N'Diseños o líneas extra personalizadas en el corte.', 300.00, 25),
        ('juanfry-buret', N'Corte Completo', N'Corte completo con acabado limpio y detalle profesional.', 500.00, 45),
        ('juanfry-buret', N'Blow Out', N'Degradado con volumen en la parte superior y contornos limpios.', 550.00, 45),
        ('juanfry-buret', N'Mid Fade', N'Degradado a media altura con transición suave y prolija.', 500.00, 45),
        ('juanfry-buret', N'High Fade', N'Degradado alto con contraste marcado y acabado limpio.', 500.00, 45),
        ('juanfry-buret', N'Taper Fade', N'Degradado limpio con transición definida y acabado a navaja.', 500.00, 45),
        ('juanfry-buret', N'Barba y Cerquillo', N'Arreglo de barba y perfilado de cerquillo con navaja.', 350.00, 30),
        ('juanfry-buret', N'Cerquillo', N'Marcado y limpieza de frente y contornos.', 150.00, 15),
        ('juanfry-buret', N'Diseños Sencillos', N'Limpieza y perfilado definido de cejas.', 150.00, 15),
        ('juanfry-buret', N'Diseños Adicionales', N'Diseños o líneas extra personalizadas en el corte.', 200.00, 20),
        ('juanfry-buret', N'Diseños Complejos', N'Diseños o líneas extra personalizadas en el corte.', 450.00, 40)
    ) v(slug, nombre, descripcion, precio, duracion)
    JOIN dbo.barberos b ON b.slug = v.slug;
END
GO

/* Semilla horarios por defecto (solo si tabla vacía) */
IF OBJECT_ID(N'dbo.horarios_barbero', N'U') IS NOT NULL AND NOT EXISTS (SELECT 1 FROM dbo.horarios_barbero)
BEGIN
    INSERT INTO dbo.horarios_barbero (barbero_id, dia_semana, hora_inicio, hora_fin, activo)
    SELECT b.id, d.dia,
           CASE WHEN d.dia IN (6,7) THEN CAST('09:00' AS TIME) ELSE CAST('10:00' AS TIME) END,
           CASE WHEN d.dia IN (6,7) THEN CAST('22:00' AS TIME) ELSE CAST('21:00' AS TIME) END,
           1
    FROM dbo.barberos b
    CROSS JOIN (VALUES (1),(2),(3),(4),(5),(6),(7)) d(dia)
    WHERE UPPER(ISNULL(b.rol,'BARBERO')) <> 'ADMIN';
END
GO


--seguimos 
USE [OtroLevelBarberiaDB];
GO

-- 1. Quitar el UNIQUE temporalmente si SQL Server impide alterar la columna
IF EXISTS (
    SELECT 1
    FROM sys.key_constraints
    WHERE name = 'UQ_horarios_barbero_dia'
      AND parent_object_id = OBJECT_ID('dbo.horarios_barbero')
)
BEGIN
    ALTER TABLE dbo.horarios_barbero DROP CONSTRAINT UQ_horarios_barbero_dia;
END
GO

-- 2. Cambiar dia_semana de TINYINT a INT
ALTER TABLE dbo.horarios_barbero ALTER COLUMN dia_semana INT NOT NULL;
GO

-- 3. Restaurar el UNIQUE
ALTER TABLE dbo.horarios_barbero
ADD CONSTRAINT UQ_horarios_barbero_dia UNIQUE (barbero_id, dia_semana);
GO