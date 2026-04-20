# Quick Start Guide

## Requisitos

- Docker y Docker Compose
- (Opcional para desarrollo frontend) Node.js y npm

## Clonar el repositorio

```bash
git clone <URL_DEL_REPO>
cd react-python-starter
```

## Levantar todo el stack (cliente, servidor, base de datos)

```bash
make run
```
Esto construye y levanta los contenedores.
- Cliente: http://localhost:3000
- Servidor: http://localhost:5000

## Parar los servicios

```bash
make stop
```

## Ejecutar tests del backend

```bash
make server-test
```

## Ejecutar tests del frontend

```bash
make client-test
```

## Crear la base de datos de test (solo la primera vez)

Si ves un error de "database ... does not exist" al correr los tests del backend, entra al contenedor de la base de datos y créala:

```bash
docker exec -it database psql -U admin -d sample_db
CREATE DATABASE sample_db_test;
\q
```

---

