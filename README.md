<<<<<<< HEAD
# Barbería - Otro Level

Proyecto full-stack simple para gestión de citas de barbería.

## Estructura
- `barberia-api/`: backend Spring Boot + frontend estático (`src/main/resources/static`).
- `barberiadb.sql`: script de base de datos (SQL Server).

## Requisitos
- Java 21.
- SQL Server (local o instancia `SQLEXPRESS`).
- Maven Wrapper incluido (`mvnw.cmd`).

## Base de datos
Ejecuta el script desde la raíz del proyecto:

```powershell
sqlcmd -S "localhost\SQLEXPRESS" -i ".\barberiadb.sql" -b
```

Crea la BD `OtroLevelBarberiaDB`, tablas, hashes BCrypt, `codigo_consulta` y el usuario de aplicación `barberia_app`.

## Variables de entorno
Configura antes de compilar o ejecutar:

```powershell
$env:DB_USERNAME = 'barberia_app'
$env:DB_PASSWORD = 'BarberiaApp2026!'
```

`DB_URL` es opcional; por defecto apunta a `localhost\SQLEXPRESS` / `OtroLevelBarberiaDB`.

## Ejecutar
```powershell
cd barberia-api
.\mvnw.cmd spring-boot:run
```

App: http://localhost:8080

## Pruebas
```powershell
cd barberia-api
.\mvnw.cmd test
```

## Accesos de barberos
- `angel-daniel-bp` / `angel2026`
- `juanfry-buret` / `juanfry2026`

El login se valida en el backend con Spring Security + BCrypt. Cada cita nueva genera un código de 6 dígitos para consultarla por teléfono desde el portal público.

## Fotos de barberos
- Las fotos de perfil se guardan en SQL Server (`dbo.barberos.foto` / `foto_content_type`), no en `localStorage`.
- Lectura pública: `GET /api/barberos/{slug}/foto`.
- Subir/quitar (solo el barbero autenticado dueño): `PUT/DELETE /api/barberos/{slug}/foto` (campo `foto`, máx. 2 MB, JPG/PNG/WebP).

## Notas
- El frontend usa `static/js/api.js` (`window.API`) para todas las llamadas al backend.
- Notas internas y días no laborables se guardan en `localStorage` del navegador.
- `target/` es output de build y no debe versionarse.
=======
# Barberia-theotrolevel
Programa para generar citas online 
>>>>>>> 783ac0d41c622134dd2ea2a130be1bd64e7767a7
