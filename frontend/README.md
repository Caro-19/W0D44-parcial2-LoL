# LoL Champions — Frontend

Cliente React para el catálogo de campeones de League of Legends. Permite
ver campeones, registrarse/loguearse, comentar y calificar campeones, y
administrar el catálogo (rol admin).

Trabajo Práctico — Parcial 2, Aplicaciones Híbridas (Tecnicatura Superior
en Diseño y Programación Web).

## ¿De qué trata?

- Consultar el catálogo de campeones (filtrando por rol).
- Ver el detalle de un campeón y sus comentarios/calificaciones.
- Registrarse e iniciar sesión.
- Comentar y calificar campeones (usuarios logueados).
- Crear, editar y eliminar campeones (solo rol admin).

## Stack

React 18, Vite, React Router DOM, Axios, Bootstrap, Context API.

## Estructura del proyecto
frontend/
├── src/
│   ├── components/     # componentes reutilizables (champions, comments, common)
│   ├── pages/           # vistas/páginas (Home, Login, Champions, Admin, etc.)
│   ├── router/          # configuración de rutas (AppRouter)
│   ├── context/         # AuthContext (manejo global de sesión)
│   ├── services/        # lógica de consumo de la API (api.js, authService, etc.)
│   └── styles/          # hojas de estilo

## Instalación y puesta en marcha

1. Instalar dependencias:
```bash
   cd frontend
   npm install
```

2. Crear el archivo `.env` en la raíz de `frontend/` (se entrega aparte) con:
VITE_API_URL=http://localhost:3000/api

3. Tener el backend corriendo (ver README del backend).

4. Levantar el proyecto:
```bash
   npm run dev
```
   Por defecto queda disponible en `http://localhost:5173`.

## Notas

- Para probar funciones de administrador, hay que registrar un usuario y
  luego actualizar su campo `rol` a `"admin"` directamente en la base de
  datos (no hay endpoint público para auto-asignarse ese rol).