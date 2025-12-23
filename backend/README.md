# DDS Backend - API REST para Gestión de Artículos

API RESTful desarrollada con Node.js y Express para la gestión integral de un sistema de inventario y catálogo de productos. Este backend implementa operaciones CRUD completas con autenticación JWT, validaciones robustas y pruebas automatizadas.

## 🚀 Características Principales

- **API REST completa** con operaciones CRUD para Artículos, Categorías y Usuarios
- **Autenticación y Autorización** mediante JSON Web Tokens (JWT)
- **Validación de datos** con Sequelize validators
- **Paginación y filtros** en consultas de artículos
- **Base de datos SQLite** con inicialización automática de datos de prueba
- **Testing automatizado** con Jest y Supertest
- **CORS** habilitado para integración con frontend

## 🛠️ Tecnologías Utilizadas

### Backend

- **Node.js** - Entorno de ejecución
- **Express 5.x** - Framework web minimalista
- **Sequelize 6.x** - ORM para manejo de base de datos
- **SQLite3** - Base de datos relacional ligera
- **JSON Web Token (JWT)** - Autenticación y autorización
- **CORS** - Cross-Origin Resource Sharing

### Testing

- **Jest** - Framework de testing
- **Supertest** - Testing de endpoints HTTP

### Desarrollo

- **Nodemon** - Auto-restart del servidor en desarrollo
- **ES Modules** - Sintaxis moderna de JavaScript (import/export)

## 📋 Estructura del Proyecto

```
dds-backend/
├── models/              # Modelos de Sequelize
│   ├── articulosModel.js      # Modelo de artículos
│   ├── categoriasModel.js     # Modelo de categorías
│   ├── usuariosModel.js       # Modelo de usuarios
│   ├── configurarSequelize.js # Configuración de Sequelize
│   └── inicializarBase.js     # Inicialización de BD
├── routes/              # Rutas de la API
│   ├── articulos.js           # Endpoints de artículos
│   ├── categorias.js          # Endpoints de categorías
│   ├── usuarios.js            # Endpoints de usuarios
│   ├── seguridad.js           # Login/Logout/Refresh
│   └── categoriasmock.js      # Datos mock
├── test/                # Tests automatizados
│   ├── articulos.test.js
│   ├── categorias.test.js
│   └── seguridad.test.js
├── .data/               # Base de datos SQLite
├── auth.js              # Middleware de autenticación JWT
├── index.js             # Punto de entrada
└── package.json
```

## 🔌 Endpoints Disponibles

### Artículos

- `GET /api/articulos` - Lista artículos con filtros y paginación
- `GET /api/articulos/:id` - Obtiene un artículo por ID
- `POST /api/articulos` - Crea un nuevo artículo
- `PUT /api/articulos/:id` - Actualiza un artículo
- `DELETE /api/articulos/:id` - Elimina un artículo

### Categorías

- `GET /api/categorias` - Lista todas las categorías
- `GET /api/categorias/:id` - Obtiene una categoría por ID
- `POST /api/categorias` - Crea una nueva categoría
- `PUT /api/categorias/:id` - Actualiza una categoría
- `DELETE /api/categorias/:id` - Elimina una categoría

### Usuarios

- `GET /api/usuarios` - Lista todos los usuarios
- `GET /api/usuarios/:id` - Obtiene un usuario por ID
- `POST /api/usuarios` - Crea un nuevo usuario
- `PUT /api/usuarios/:id` - Actualiza un usuario
- `DELETE /api/usuarios/:id` - Elimina un usuario

### Seguridad

- `POST /api/login` - Autenticación de usuarios
- `POST /api/logout` - Cierre de sesión
- `POST /api/token` - Renovación de access token

## ⚙️ Instalación y Configuración

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd dds-backend
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Iniciar el servidor en modo desarrollo**

```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:3000`

4. **Ejecutar tests**

```bash
npm test
```

## 🔐 Autenticación

El sistema implementa autenticación JWT con dos tipos de tokens:

- **Access Token**: Expira en 20 minutos
- **Refresh Token**: Permite renovar el access token

### Usuarios de Prueba

| Usuario | Contraseña | Rol      |
| ------- | ---------- | -------- |
| admin   | 123        | jefe     |
| juan    | 123        | empleado |

### Ejemplo de Login

```javascript
POST /api/login
Content-Type: application/json

{
  "usuario": "admin",
  "clave": "123"
}
```

### Uso del Token

```javascript
GET /api/articulos
Authorization: Bearer <access_token>
```

## 📊 Modelo de Datos

### Artículos

- IdArticulo (PK)
- Nombre (String, 5-60 caracteres)
- Precio (Decimal)
- CodigoDeBarra (String, 13 dígitos)
- IdCategoria (FK)
- Stock (Integer)
- FechaAlta (Date)
- Activo (Boolean)

### Categorías

- IdCategoria (PK)
- Nombre (String)

### Usuarios

- IdUsuario (PK)
- Nombre (String)
- Clave (String)
- Rol (String)

## 🧪 Testing

El proyecto incluye tests automatizados con Jest:

```bash
npm test
```

Los tests cubren:

- Endpoints de artículos (CRUD completo)
- Endpoints de categorías
- Autenticación y autorización
- Validaciones de datos

## 📦 Scripts Disponibles

```json
{
  "dev": "nodemon index.js", // Modo desarrollo con auto-reload
  "test": "jest --testTimeout=10000" // Ejecutar tests
}
```

## 🔧 Validaciones Implementadas

- **Nombre de artículo**: 5-60 caracteres, único
- **Código de barras**: Formato numérico de 13 dígitos
- **Precio**: Campo requerido, tipo decimal
- **Stock**: Valor numérico válido
- **Fecha de alta**: Formato de fecha válido

## 🌐 CORS

El servidor tiene CORS habilitado para permitir peticiones desde cualquier origen, facilitando la integración con aplicaciones frontend.

## 📝 Características Técnicas

- **ES Modules**: Sintaxis moderna de JavaScript (import/export)
- **Arquitectura MVC**: Separación de responsabilidades
- **ORM Sequelize**: Abstracción de base de datos
- **Inicialización automática**: La BD se crea con datos de prueba al primer inicio
- **Manejo de errores**: Validaciones y respuestas HTTP apropiadas
- **Testing E2E**: Tests de integración con Supertest

## 👨‍💻 Autor

Desarrollado como proyecto académico para la materia Desarrollo de Software.

## 📄 Licencia

ISC

---

⭐ Si este proyecto te fue útil, no olvides darle una estrella en GitHub!
