# Practica Final: Aplicación web de CV personal

## Requisitos

- Docker instalado.
- Docker Compose compatible con el comando `docker compose`.

## Ejecución rápida

1. Abrir terminal en la raíz del proyecto.
2. Ejecutar:
   ```powershell
   docker compose up -d
   ```
3. Esperar a que los servicios arranquen.
4. Abrir en el navegador:
   - Frontend: `http://localhost:3000`
   - Backend (API): `http://localhost:4000`

## Detalles de los servicios

- `database`: MySQL 8.0.
  - Crea la base de datos `cv_db` automáticamente.
  - Ejecuta `./database/init.sql` en `/docker-entrypoint-initdb.d` la primera vez que se inicializa el volumen.
  - Inserta las tablas y los datos iniciales automáticamente.
- `backend`: usa la imagen `jimenamontac/montano-backend:v1`.
  - Se conecta al servicio `database` con `DB_HOST=database`.
  - Expone el puerto `4000`.
- `frontend`: usa la imagen `jimenamontac/montano-frontend:v1`.
  - Expone el puerto `3000`.

## Parar servicios

```powershell
docker compose down
```

## Reiniciar la base de datos

Si necesitas volver a ejecutar `init.sql` desde cero:

```powershell
docker compose down -v
docker compose up -d
```

## Actualizar las imágenes locales en Docker Hub

Si cambiaste el backend o el frontend y quieres subir la imagen actualizada:

```powershell
cd backend
docker build -t jimenamontac/montano-backend:v1 .
docker push jimenamontac/montano-backend:v1

cd ../frontend
docker build -t jimenamontac/montano-frontend:v1 .
docker push jimenamontac/montano-frontend:v1
```

Luego, vuelve a la raíz y ejecuta:

```powershell
docker compose up -d
```

## Notas

- El volumen `mysql_data` preserva los datos entre reinicios.
- El servicio `backend` depende del estado `healthy` de `database`.
- Si ya tienes la base de datos creada y quieres limpiar todo, usa `docker compose down -v`.
