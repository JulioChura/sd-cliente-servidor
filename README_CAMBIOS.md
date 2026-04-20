# Cambios realizados para gestión de usuarios

## Resumen
Se implementó un sistema básico de gestión de usuarios en el proyecto react-python-starter, permitiendo:
- Registro de usuario (username, email, password)
- Login con usuario y clave
- Recuperación de contraseña (flujo de "olvidé mi contraseña")

## Cambios Backend (Flask)
- Se agregó el modelo `User` en `server/app/api/models/user.py`.
- Se creó el blueprint `user_blueprint` en `server/app/api/blueprints/user.py` con endpoints:
  - `/api/users/register` (POST): Registro de usuario
  - `/api/users/login` (POST): Login con usuario y clave
  - `/api/users/forgot-password` (POST): Solicitud de recuperación de contraseña
  - `/api/users/reset-password` (POST): Restablecimiento de contraseña
- Se actualizó `server/app/__init__.py` para registrar el nuevo blueprint.
- Se añadieron tests básicos en `server/test/test_user.py`.
- Se actualizó la base de datos para incluir la tabla de usuarios.
- Se agregó hash de contraseñas usando `werkzeug.security`.

## Cambios Frontend (React)
- Se crearon los componentes:
  - `Login.js`: Formulario de login con usuario y clave.
  - `ForgotPassword.js`: Formulario para solicitar recuperación de contraseña.
  - `ResetPassword.js`: Formulario para restablecer contraseña (token enviado por email).
  - Se actualizó el flujo de rutas en `Routes.js` y navegación en `App.js`.
- Se añadió gestión de estado de autenticación y almacenamiento de token JWT en localStorage.
- Se actualizó `apiClient/Axios.js` para manejar el token JWT.

## Dependencias y versiones
- Backend (Flask):
  - Flask==1.1.1
  - Flask-SQLAlchemy==2.4.0
  - flask-cors==3.0.8
  - werkzeug (incluido en Flask)
- Frontend (React):
  - React 16+
  - axios
  - No se añadieron dependencias nuevas fuera de las ya presentes en package.json

## Notas
- El flujo de "olvidé mi contraseña" simula el envío de email (por consola/log) para desarrollo.
- El sistema es básico y puede ser extendido con validaciones, confirmación de email, etc.

---

Para detalles de endpoints y ejemplos de uso, ver el README_ESTRUCTURA.md y la documentación inline en los archivos fuente.