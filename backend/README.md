# LoL Champions API — Backend

API REST para gestionar un catálogo de campeones de League of Legends, con
usuarios, autenticación JWT y comentarios/valoraciones de los usuarios sobre
cada campeón.

Trabajo Práctico — Parcial 2, Aplicaciones Híbridas (Tecnicatura Superior en
Diseño y Programación Web).

## ¿De qué trata?

La aplicación permite:

- Registrarse e iniciar sesión (contraseñas encriptadas con `bcrypt` + JWT).
- Consultar el catálogo de campeones (público).
- Crear, editar y eliminar campeones (solo usuarios con rol `admin`).
- Comentar y calificar (1 a 5) un campeón (cualquier usuario autenticado).
- Editar o borrar los propios comentarios (o cualquier comentario, si sos `admin`).

## Entidades

- **User**: nombre, email, password (hasheada), rol (`usuario` | `admin`).
- **Champion**: nombre, rolPrincipal, region, dificultad, tipoDaño, descripción, imagenUrl, creadoPor (User).
- **Comentario**: texto, calificación (1-5), usuario (User), champion (Champion).

## Stack

Node.js, Express 5, MongoDB + Mongoose, JWT (`jsonwebtoken`), `bcryptjs`,
`express-validator`, `cors`, `dotenv`.

## Estructura del proyecto

```
backend/
├── app.js                  # configuración de express, montaje de rutas y errores
├── server.js                # punto de entrada, conexión a DB y arranque del server
├── config/
│   └── database.js          # conexión a MongoDB
├── models/                  # esquemas de Mongoose (User, Champion, Comentario)
├── controllers/              # controladores: reciben el request y arman la respuesta
├── services/                 # lógica de negocio, interactúan con los modelos
├── routes/                   # definición de endpoints (routers de Express)
├── middlewares/               # verificarToken, verificarAdmin, validarCampos, errorHandler
├── validators/                # reglas de validación de datos (express-validator)
└── utils/
    └── jwt.js                 # generación del JWT
```

## Instalación y puesta en marcha

1. Instalar dependencias:

   ```bash
   cd backend
   npm install
   ```

2. Crear el archivo `.env` en la raíz de `backend/` (se entrega aparte) con:

   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/lol_champions
   JWT_SECRET=tu_secreto
   ```

3. Tener una instancia de MongoDB corriendo (local o Atlas) apuntada por `MONGO_URI`.

4. Levantar el servidor:

   ```bash
   npm run dev    # con nodemon (desarrollo)
   npm start      # producción
   ```

   El servidor queda escuchando en `http://localhost:3000`.

## Endpoints

### Auth (`/api/auth`)

| Método | Endpoint             | Descripción           | Auth |
|--------|-----------------------|------------------------|------|
| POST   | `/api/auth/register`  | Registra un usuario    | No   |
| POST   | `/api/auth/login`     | Inicia sesión, devuelve token | No |

### Champions (`/api/champions`)

| Método | Endpoint                          | Descripción                        | Auth          |
|--------|-------------------------------------|--------------------------------------|----------------|
| GET    | `/api/champions`                    | Lista campeones (filtros `?rolPrincipal=` `?region=`) | No  |
| GET    | `/api/champions/:id`                | Obtiene un campeón                  | No             |
| POST   | `/api/champions`                    | Crea un campeón                     | Sí (admin)     |
| PUT    | `/api/champions/:id`                | Actualiza un campeón                | Sí (admin)     |
| DELETE | `/api/champions/:id`                | Elimina un campeón                  | Sí (admin)     |

### Comentarios (anidados a un Champion y por id propio)

| Método | Endpoint                                       | Descripción                          | Auth               |
|--------|--------------------------------------------------|-----------------------------------------|----------------------|
| GET    | `/api/champions/:championId/comentarios`         | Lista comentarios de un campeón         | No                   |
| POST   | `/api/champions/:championId/comentarios`         | Crea un comentario sobre ese campeón    | Sí (cualquier user)  |
| GET    | `/api/comentarios/:id`                            | Obtiene un comentario                   | No                   |
| PUT    | `/api/comentarios/:id`                            | Edita un comentario propio              | Sí (dueño)           |
| DELETE | `/api/comentarios/:id`                            | Elimina un comentario                   | Sí (dueño o admin)   |

### Autenticación

Las rutas protegidas requieren el header:

```
Authorization: Bearer <token>
```

El token se obtiene al hacer login o registro.

## Notas

- El primer usuario `admin` debe crearse registrándose normalmente y luego
  actualizando su `rol` a `"admin"` directamente en la base de datos
  (no existe endpoint público para auto-asignarse ese rol, por seguridad).
- El archivo `.env` se entrega por separado, tal como pide la consigna.
