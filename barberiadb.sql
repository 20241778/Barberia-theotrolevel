SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

-- ============================================================
-- 1. Crear base de datos (si no existe)
-- ============================================================
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'OtroLevelBarberiaDB')
BEGIN
    CREATE DATABASE OtroLevelBarberiaDB;
END
GO

USE OtroLevelBarberiaDB;
GO

-- ============================================================
-- 2. Tabla de barberos
-- ============================================================
IF OBJECT_ID('dbo.barberos', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.barberos (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        nombre NVARCHAR(100) NOT NULL,
        especialidad NVARCHAR(150) NOT NULL,
        telefono_whatsapp NVARCHAR(25) NOT NULL,
        slug NVARCHAR(60) NOT NULL UNIQUE,
        activo BIT NOT NULL DEFAULT 1,
        password_hash NVARCHAR(100) NOT NULL,
        foto VARBINARY(MAX) NULL,
        foto_content_type NVARCHAR(50) NULL
    );
END
GO

IF COL_LENGTH('dbo.barberos', 'password_hash') IS NULL
BEGIN
    ALTER TABLE dbo.barberos ADD password_hash NVARCHAR(100) NULL;
END
GO

IF COL_LENGTH('dbo.barberos', 'foto') IS NULL
BEGIN
    ALTER TABLE dbo.barberos ADD foto VARBINARY(MAX) NULL;
END
GO

IF COL_LENGTH('dbo.barberos', 'foto_content_type') IS NULL
BEGIN
    ALTER TABLE dbo.barberos ADD foto_content_type NVARCHAR(50) NULL;
END
GO

-- Contraseñas iniciales hasheadas con BCrypt: angel2026 / juanfry2026
UPDATE dbo.barberos
SET password_hash = CASE slug
        WHEN 'angel-daniel-bp' THEN '$2a$10$6f0Aab.9zGsA/12Q4uOpsO7teEm/KDCYhfdzSUkWfFRfHA9cO/4yy'
        WHEN 'juanfry-buret' THEN '$2a$10$zGwtyKja.puyzKD049XAMu0Le/0VqbzXkqNpxc18Vs2gNHrT.cXtu'
        ELSE COALESCE(password_hash, '$2a$10$6f0Aab.9zGsA/12Q4uOpsO7teEm/KDCYhfdzSUkWfFRfHA9cO/4yy')
    END
WHERE password_hash IS NULL OR password_hash = '';
GO

ALTER TABLE dbo.barberos ALTER COLUMN password_hash NVARCHAR(100) NOT NULL;
GO

IF NOT EXISTS (SELECT 1 FROM dbo.barberos WHERE slug = 'angel-daniel-bp')
BEGIN
    INSERT INTO dbo.barberos (nombre, especialidad, telefono_whatsapp, slug, activo, password_hash)
    VALUES ('Angel Daniel DP', 'Degradados limpios y barba', '8094494455', 'angel-daniel-bp', 1,
            '$2a$10$6f0Aab.9zGsA/12Q4uOpsO7teEm/KDCYhfdzSUkWfFRfHA9cO/4yy');
END
ELSE
BEGIN
    UPDATE dbo.barberos
    SET nombre = 'Angel Daniel DP',
        especialidad = 'Degradados limpios y barba',
        telefono_whatsapp = '8094494455',
        activo = 1,
        password_hash = '$2a$10$6f0Aab.9zGsA/12Q4uOpsO7teEm/KDCYhfdzSUkWfFRfHA9cO/4yy'
    WHERE slug = 'angel-daniel-bp';
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.barberos WHERE slug = 'juanfry-buret')
BEGIN
    INSERT INTO dbo.barberos (nombre, especialidad, telefono_whatsapp, slug, activo, password_hash)
    VALUES ('Juanfry Buret', 'Taper fade y estilo urbano', '8098183224', 'juanfry-buret', 1,
            '$2a$10$zGwtyKja.puyzKD049XAMu0Le/0VqbzXkqNpxc18Vs2gNHrT.cXtu');
END
ELSE
BEGIN
    UPDATE dbo.barberos
    SET nombre = 'Juanfry Buret',
        especialidad = 'Taper fade y estilo urbano',
        telefono_whatsapp = '8098183224',
        activo = 1,
        password_hash = '$2a$10$zGwtyKja.puyzKD049XAMu0Le/0VqbzXkqNpxc18Vs2gNHrT.cXtu'
    WHERE slug = 'juanfry-buret';
END
GO

-- ============================================================
-- 3. Tabla de citas (fecha_hora, código de consulta y UNIQUE)
-- ============================================================
IF OBJECT_ID('dbo.citas', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.citas (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        barbero_id BIGINT NOT NULL,
        cliente_nombre NVARCHAR(100) NOT NULL,
        cliente_telefono NVARCHAR(25) NOT NULL,
        servicio NVARCHAR(120) NOT NULL,
        fecha_hora DATETIME2(0) NOT NULL,
        estado NVARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
        codigo_consulta NVARCHAR(6) NOT NULL,
        creado_en DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

        CONSTRAINT FK_citas_barberos FOREIGN KEY (barbero_id) REFERENCES dbo.barberos(id),
        -- telefono ya no es unico globalmente: la regla se valida en backend (citas activas)
    );
END
GO

IF COL_LENGTH('dbo.citas', 'codigo_consulta') IS NULL
BEGIN
    ALTER TABLE dbo.citas ADD codigo_consulta NVARCHAR(6) NULL;
END
GO

UPDATE dbo.citas
SET codigo_consulta = RIGHT('000000' + CONVERT(NVARCHAR(6), id % 1000000), 6)
WHERE codigo_consulta IS NULL OR codigo_consulta = '';
GO

ALTER TABLE dbo.citas ALTER COLUMN codigo_consulta NVARCHAR(6) NOT NULL;
GO

IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE name = 'UQ_citas_codigo_consulta' AND object_id = OBJECT_ID('dbo.citas')
)
BEGIN
    ALTER TABLE dbo.citas ADD CONSTRAINT UQ_citas_codigo_consulta UNIQUE (codigo_consulta);
END
GO

IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE name = 'UX_citas_barbero_fecha_hora_activa' AND object_id = OBJECT_ID('dbo.citas')
)
BEGIN
    CREATE UNIQUE INDEX UX_citas_barbero_fecha_hora_activa
    ON dbo.citas (barbero_id, fecha_hora)
    WHERE estado <> 'CANCELADA';
END
GO

-- ============================================================
-- 4. Usuario de aplicación con privilegios mínimos
-- ============================================================
IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = 'barberia_app')
BEGIN
    CREATE LOGIN barberia_app WITH PASSWORD = 'BarberiaApp2026!', CHECK_POLICY = ON;
END
ELSE
BEGIN
    ALTER LOGIN barberia_app WITH PASSWORD = 'BarberiaApp2026!';
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.database_principals WHERE name = 'barberia_app')
BEGIN
    CREATE USER barberia_app FOR LOGIN barberia_app;
END
GO

IF IS_ROLEMEMBER('db_owner', 'barberia_app') = 1
BEGIN
    ALTER ROLE db_owner DROP MEMBER barberia_app;
END
GO

IF IS_ROLEMEMBER('db_datareader', 'barberia_app') IS NULL
   OR IS_ROLEMEMBER('db_datareader', 'barberia_app') = 0
BEGIN
    ALTER ROLE db_datareader ADD MEMBER barberia_app;
END
GO

IF IS_ROLEMEMBER('db_datawriter', 'barberia_app') IS NULL
   OR IS_ROLEMEMBER('db_datawriter', 'barberia_app') = 0
BEGIN
    ALTER ROLE db_datawriter ADD MEMBER barberia_app;
END
GO

SELECT TOP 10
    c.id,
    b.nombre AS barbero,
    c.cliente_nombre,
    c.cliente_telefono,
    c.codigo_consulta,
    c.servicio,
    c.fecha_hora,
    c.estado,
    c.creado_en
FROM dbo.citas c
INNER JOIN dbo.barberos b ON b.id = c.barbero_id
ORDER BY c.id DESC;

IF EXISTS (SELECT 1 FROM sys.key_constraints WHERE name = 'UQ_citas_cliente_telefono' AND parent_object_id = OBJECT_ID('dbo.citas'))
BEGIN
    ALTER TABLE dbo.citas DROP CONSTRAINT UQ_citas_cliente_telefono;
END
GO

-- a ver si funciono 

USE OtroLevelBarberiaDB;
GO

-- 1. Agregar columnas nuevas solo si no existen
IF COL_LENGTH('dbo.barberos', 'rol') IS NULL
BEGIN
    ALTER TABLE dbo.barberos
    ADD rol NVARCHAR(20) NOT NULL CONSTRAINT DF_barberos_rol DEFAULT 'BARBERO';
END
GO

IF COL_LENGTH('dbo.barberos', 'instagram_url') IS NULL
BEGIN
    ALTER TABLE dbo.barberos ADD instagram_url NVARCHAR(255) NULL;
END
GO

IF COL_LENGTH('dbo.barberos', 'foto_url') IS NULL
BEGIN
    ALTER TABLE dbo.barberos ADD foto_url NVARCHAR(500) NULL;
END
GO

-- 2. Asegurar que los barberos actuales tengan rol 'BARBERO' y sus Instagram
UPDATE dbo.barberos
SET rol = 'BARBERO',
    instagram_url = CASE slug
        WHEN 'angel-daniel-bp' THEN 'https://www.instagram.com/theotrolevelbarbershop?knvt=eGk0Ymc4d3IwbDUx'
        WHEN 'juanfry-buret' THEN 'https://www.instagram.com/juanfryrd?evlk=anMxMzVzNG5nbGsx'
        ELSE instagram_url
    END
WHERE slug IN ('angel-daniel-bp', 'juanfry-buret');
GO

-- 3. Crear el usuario ADMIN inicial (password: Admin123*)
IF NOT EXISTS (SELECT 1 FROM dbo.barberos WHERE slug = 'admin')
BEGIN
    INSERT INTO dbo.barberos (nombre, especialidad, telefono_whatsapp, slug, activo, password_hash, rol)
    VALUES (
        'Administrador',
        'Admin',
        '0000000000',
        'admin',
        1,
        '$2a$10$uGKyxE6y.T6iLYV80QMbIePf8rp9gv6H0WA9HlO6HFj8yfJMdXYBa',
        'ADMIN'
    );
END
ELSE
BEGIN
    UPDATE dbo.barberos
    SET rol = 'ADMIN',
        activo = 1
    WHERE slug = 'admin';
END
GO

-- 4. Verificar barberos/administrador
SELECT id, nombre, slug, rol, activo, telefono_whatsapp, instagram_url
FROM dbo.barberos;
GO

SELECT * FROM dbo.citas;