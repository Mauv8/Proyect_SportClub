# SportClub — Frontend (React SPA)

Aplicación SPA construida con React + Vite que consume la API REST de [backend-sportclub](https://github.com/JavierAhumadaCortes/backend-sportclub) para la gestión de un club deportivo: usuarios, deportes, salas, horarios, coaches y reservas.

Proyecto desarrollado para la Evaluación Sumativa 3 — Programación Front End (INACAP).

## Stack

- React 19 + Vite 8
- React Router 7 (rutas protegidas por rol)
- React-Bootstrap + Bootstrap 5 (UI, modales)
- SweetAlert2 (confirmaciones, éxito, error)
- Axios (consumo de API)
- lucide-react / react-icons (iconografía)

## Roles y flujos

| Rol | Flujos |
|-----|--------|
| Administrador | Gestión de Usuarios, Deportes, Salas, Asignaciones (Deporte+Sala+Coach), Horarios, Reservas (solo lectura) |
| Coach | Mis Clases, Mi Horario |
| Usuario | Clases Disponibles, Crear/Cancelar Reserva, Mis Reservas |
| Todos | Login, Registro, Mi Perfil, Cambio de Contraseña |

## Configuración local

```bash
npm install
cp .env.example .env
# Edita .env y define VITE_API_URL apuntando a tu backend (por defecto http://localhost:3000/api)
npm run dev
```

## Build de producción

```bash
npm run build   # genera dist/
npm run preview # sirve el build localmente para probarlo
```

## Variables de entorno

| Variable | Descripción | Default |
|----------|-------------|---------|
| `VITE_API_URL` | URL base de la API backend | `http://localhost:3000/api` |

## Estructura relevante

```
src/
  components/     Componentes reutilizables (Sidebar, CrudManager, Loader, Navbar)
  context/        AuthContext (sesión, rol, token)
  layouts/        Layouts por rol (Admin/Coach/User)
  pages/          Páginas por rol + páginas públicas (Home, Login, Register, Profile)
  routes/         Definición de rutas y PrivateRoute
  services/       Clientes de la API (uno por recurso del backend)
  utils/          Helpers (SweetAlert2, manejo de errores)
```

## Despliegue

Ver guía paso a paso de despliegue en AWS (Nginx + proxy al backend) entregada junto con este proyecto.
