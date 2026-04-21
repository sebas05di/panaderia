# Panadería — Backend en Node.js puro

API REST para la gestión de una panadería: usuarios, ventas diarias, gastos, preparaciones (productos) e inventario. Construida **sin frameworks** (sin Express), usando únicamente los módulos nativos de Node.js.

---

## Stack

- **Runtime:** Node.js (módulo `http` nativo)
- **Base de datos:** MongoDB + Mongoose (ODM)
- **Autenticación:** JWT con `jsonwebtoken`
- **Hash de contraseñas:** `bcryptjs`
- **Configuración:** `dotenv`

> No se usan Express, body-parser ni cors. El router, el parser de cuerpo, el CORS, la cadena de middlewares, el logger y el manejo de errores son implementaciones propias.

---

## Estructura del proyecto

```
panaderia/
├── index.js                  # Punto de entrada: carga env, conecta DB, arranca servidor
├── server.js                 # Servidor HTTP nativo + dispatch a rutas
├── config/
│   ├── env.js                # Validación y exposición de variables de entorno
│   └── database.js           # Conexión / desconexión de MongoDB
├── core/                     # Infraestructura propia (equivalente a Express)
│   ├── router.js             # Router con parámetros y sub-routers
│   ├── middleware.js         # Ejecución encadenada de handlers con next()
│   ├── request.js            # Parser de JSON / urlencoded con límite de tamaño
│   ├── response.js           # res.status().send() / res.json() sobre ServerResponse
│   ├── cors.js               # Cabeceras CORS y manejo de preflight
│   └── logger.js             # Log estructurado por petición
├── routes/                   # Definición declarativa de endpoints
├── controllers/              # Lógica de negocio por recurso
├── middleware/               # verificarToken, soloAdmin
├── models/                   # Schemas de Mongoose
├── helpers/auth.js           # Firma y verificación de JWT
└── scripts/seed.js           # Creación del primer admin
```

---

## Variables de entorno

Crear un archivo `.env` en la raíz:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/panaderia
JWT_SECRET=una_clave_secreta_larga_y_aleatoria
JWT_EXPIRES_IN=8h
NODE_ENV=development
```

`JWT_SECRET` y `MONGODB_URI` son obligatorias — el servidor aborta si faltan.

---

## Puesta en marcha

```bash
npm install          # instalar dependencias
npm run seed         # crear admin inicial (admin@panaderia.com / admin1234)
npm start            # arrancar servidor en modo producción
npm run dev          # arrancar con --watch (recarga en cambios)
```

---

## Autenticación

1. `POST /api/auth/login` con `{ correo, contraseña }` → devuelve `{ token, usuario }`
2. Enviar el token en las siguientes peticiones:
   ```
   Authorization: Bearer <token>
   ```

Roles: `admin` (acceso total) y `empleado` (solo lectura de ventas/gastos/preparaciones/stock).

---

## Endpoints

Todos bajo el prefijo `/api`. Las operaciones de escritura (POST/PUT/DELETE) sobre recursos de negocio requieren rol `admin`.

### Autenticación y usuarios
| Método | Ruta                | Auth      | Descripción                  |
|--------|---------------------|-----------|------------------------------|
| POST   | `/auth/login`       | público   | Login, retorna JWT           |
| GET    | `/auth/perfil`      | token     | Perfil del usuario actual    |
| GET    | `/usuarios`         | admin     | Listar usuarios              |
| POST   | `/usuarios`         | admin     | Crear usuario                |
| PUT    | `/usuarios/:id`     | admin     | Editar usuario               |
| DELETE | `/usuarios/:id`     | admin     | Eliminar usuario             |

### Ventas diarias
| Método | Ruta              | Auth    |
|--------|-------------------|---------|
| GET    | `/ventas?fecha=YYYY-MM-DD` | token |
| POST   | `/ventas`         | admin   |
| PUT    | `/ventas/:id`     | admin   |
| DELETE | `/ventas/:id`     | admin   |

### Gastos
| Método | Ruta              | Auth    |
|--------|-------------------|---------|
| GET    | `/gastos?fecha=YYYY-MM-DD` | token |
| POST   | `/gastos`         | admin   |
| PUT    | `/gastos/:id`     | admin   |
| DELETE | `/gastos/:id`     | admin   |

### Preparaciones (productos)
| Método | Ruta                    | Auth    |
|--------|-------------------------|---------|
| GET    | `/preparaciones`        | token   |
| GET    | `/preparaciones/:id`    | token   |
| POST   | `/preparaciones`        | admin   |
| PUT    | `/preparaciones/:id`    | admin   |
| DELETE | `/preparaciones/:id`    | admin   |

### Stock
| Método | Ruta                          | Auth    |
|--------|-------------------------------|---------|
| GET    | `/stock?preparacion=<id>`     | token   |
| GET    | `/stock/:id`                  | token   |
| POST   | `/stock`                      | admin   |
| PUT    | `/stock/:id`                  | admin   |
| DELETE | `/stock/:id`                  | admin   |

---

## Formato de respuestas

Éxito:
```json
{ "ok": true, "data": { ... } }
```

Error:
```json
{ "ok": false, "mensaje": "...", "error": "opcional" }
```

Códigos: `200` OK · `201` Creado · `400` Datos inválidos · `401` No autenticado · `403` No autorizado · `404` No encontrado · `409` Conflicto · `413` Payload grande · `500` Error interno.

---

## Diseño y decisiones técnicas

- **Router propio** con soporte para parámetros de ruta (`:id`) y sub-routers montables con prefijo (ej. `/api`).
- **Middlewares encadenados** al estilo Express (`(req, res, next) => ...`) sobre `Promise` para permitir `async/await` en controllers.
- **Body parser** limita el payload a 1 MB y soporta `application/json` y `application/x-www-form-urlencoded`.
- **Validación de entorno** al arranque: el proceso aborta si falta una variable crítica.
- **Apagado elegante** (`SIGINT` / `SIGTERM`): cierra el servidor HTTP y desconecta Mongoose antes de salir.
- **Manejo centralizado de errores** en `server.js`: cualquier excepción en un handler se convierte en una respuesta JSON consistente.
- **Separación por capas:** rutas → middlewares → controladores → modelos.

---

## Ejemplo de uso

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"correo":"admin@panaderia.com","contraseña":"admin1234"}'

# Crear una preparación
curl -X POST http://localhost:3000/api/preparaciones \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Pan francés",
    "tiempo_preparacion": 120,
    "precio_unidad": 1500,
    "unidades_por_preparacion": 30,
    "ingredientes": [
      {"nombre":"Harina","cantidad":1,"unidad":"kg"},
      {"nombre":"Levadura","cantidad":20,"unidad":"g"}
    ]
  }'
```

---

## Autor

- Mariana Patiño
- Mariana Gutierrez
- Sebastian Lopez