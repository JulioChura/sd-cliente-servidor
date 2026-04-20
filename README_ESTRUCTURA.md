# Estructura del Proyecto: react-python-starter

Este proyecto es un boilerplate minimalista que integra un frontend en React, un backend en Python (Flask), y una base de datos PostgreSQL, todo orquestado con Docker y Docker Compose. Incluye además herramientas para CI/CD con Jenkins y Github Actions.

## Estructura de Carpetas Principal

- **client/**: Aplicación frontend en React.
  - `src/`: Código fuente React (componentes, rutas, estilos, etc).
  - `Dockerfile`: Imagen Docker para el cliente.
- **server/**: Backend en Python usando Flask.
  - `app/`: Código fuente Flask.
    - `api/blueprints/`: Blueprints de la API (ejemplo: foo).
    - `api/models/`: Modelos de base de datos (ejemplo: Foo).
    - `config.py`: Configuración de Flask y SQLAlchemy.
  - `test/`: Pruebas unitarias del backend.
  - `Dockerfile`: Imagen Docker para el servidor.
  - `manage.py`: Script de gestión (crear BD, seed, test, etc).
- **database/**: Dockerfile y scripts SQL para inicializar la base de datos PostgreSQL.
- **deployment/**: Archivos y scripts para despliegue y CI/CD.
  - `docker-compose.yml`: Orquestación de Jenkins y otros servicios para CI/CD.
  - `jenkins/`: Configuración de Jenkins (Dockerfile, plugins, jobs, scripts).
- **e2e/**: Pruebas end-to-end usando Puppeteer.
- **docker-compose.yml**: Orquestación principal para desarrollo local (cliente, servidor, base de datos).
- **Makefile**: Comandos de automatización para desarrollo, test y despliegue.
- **README.md**: Documentación principal del proyecto.

## Flujo General

- **Frontend**: React (puerto 3000, contenedor `client`).
- **Backend**: Flask (puerto 5000, contenedor `server`).
- **Base de datos**: PostgreSQL (puerto 5432, contenedor `database`).
- **CI/CD**: Jenkins y Github Actions.

## Comandos Útiles (Makefile)
- `make run`: Levanta toda la aplicación (cliente, servidor, base de datos).
- `make stop`: Detiene los contenedores.
- `make build`: Construye las imágenes Docker.
- `make server-test`: Ejecuta tests del backend.
- `make client-test`: Ejecuta tests del frontend.

## Autenticación
Actualmente, el proyecto no incluye un sistema de autenticación de usuarios listo para producción. El backend expone endpoints de ejemplo (foo) y el frontend tiene componentes básicos. La gestión de usuarios (login, registro, recuperación de contraseña) debe ser implementada.

---

Este README puede ser ampliado con detalles de endpoints, estructura de base de datos y pasos de despliegue según se avance en la personalización del proyecto.