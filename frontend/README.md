# Frontend - Sistema de Gestión de Inventario

Aplicación web desarrollada con React y Vite que consume una API REST para gestionar un sistema completo de inventario. Implementa un ABM (Alta, Baja, Modificación) de artículos, categorías y usuarios con autenticación JWT, validación de formularios y una interfaz moderna con Bootstrap.

## 🚀 Características Principales

- **ABM Completo de Artículos** con búsqueda, paginación y filtros
- **Gestión de Categorías** con datos en tiempo real
- **Sistema de Usuarios** con roles y permisos
- **Autenticación JWT** con login/logout y rutas protegidas
- **Validación de Formularios** con React Hook Form
- **Modal Dialog Reutilizable** para alertas y confirmaciones
- **Interceptores HTTP** para manejo automático de tokens
- **Diseño Responsive** con Bootstrap 5 y FontAwesome
- **Paginación Dinámica** en listados de artículos
- **Búsqueda con Filtros** por nombre y estado activo/inactivo

## 🛠️ Tecnologías Utilizadas

### Frontend Framework

- **React 19** - Biblioteca de JavaScript para interfaces de usuario
- **Vite 7** - Build tool y dev server ultrarrápido
- **React Router DOM 7** - Enrutamiento y navegación

### UI/UX

- **Bootstrap 5.3** - Framework CSS responsive
- **React Bootstrap 2.10** - Componentes de Bootstrap para React
- **FontAwesome 7** - Librería de iconos
- **CSS Custom** - Estilos personalizados

### Gestión de Estado y Formularios

- **React Hook Form 7** - Gestión de formularios con validación
- **React Hooks** - useState, useEffect, useNavigate, useParams

### HTTP Client

- **Axios 1.13** - Cliente HTTP con interceptores
- **Interceptores personalizados** - Manejo de tokens JWT y errores

### Utilidades

- **Moment.js 2.30** - Manipulación y formato de fechas

### Desarrollo

- **ESLint** - Linter para código JavaScript/React
- **Vite Plugin React** - Fast Refresh y HMR

## 📋 Estructura del Proyecto

```
paso-a-paso-frontend/
├── src/
│   ├── components/           # Componentes React
│   │   ├── articulos/       # Módulo de artículos
│   │   │   ├── Articulos.jsx           # Componente principal
│   │   │   ├── ArticulosBuscar.jsx     # Formulario búsqueda
│   │   │   ├── ArticulosListado.jsx    # Tabla con paginación
│   │   │   └── ArticulosRegistro.jsx   # Formulario ABM
│   │   ├── login/           # Módulo de autenticación
│   │   │   └── Login.jsx
│   │   ├── Categorias.jsx   # Gestión de categorías
│   │   ├── Usuarios.jsx     # Gestión de usuarios
│   │   ├── Menu.jsx         # Barra de navegación
│   │   ├── Footer.jsx       # Pie de página
│   │   ├── Inicio.jsx       # Página de inicio
│   │   ├── ModalDialog.jsx  # Modal reutilizable
│   │   └── RequireAuth.jsx  # HOC para rutas protegidas
│   ├── services/            # Servicios de API
│   │   ├── articulos.service.js
│   │   ├── categorias.service.js
│   │   ├── usuarios.service.js
│   │   ├── auth.service.js          # Autenticación JWT
│   │   ├── http.service.js          # Cliente HTTP con interceptores
│   │   ├── modalDialog.service.js   # Servicio de modales
│   │   └── categoria-mock.service.js
│   ├── datos-mock/          # Datos de prueba
│   ├── assets/              # Recursos estáticos
│   ├── App.jsx              # Componente principal
│   ├── App.css              # Estilos globales
│   ├── config.js            # Configuración de URLs
│   └── main.jsx             # Punto de entrada
├── public/                  # Archivos públicos
├── index.html              # HTML principal
├── vite.config.js          # Configuración de Vite
├── eslint.config.js        # Configuración de ESLint
└── package.json
```

## 🎯 Funcionalidades Detalladas

### Módulo de Artículos

- **Listado paginado** con 10 registros por página
- **Búsqueda** por nombre de artículo
- **Filtro** por estado (Activo/Inactivo)
- **Alta de artículos** con validación de campos
- **Modificación** de artículos existentes
- **Activar/Desactivar** artículos (borrado lógico)
- **Consulta** de detalles de artículos
- **Navegación entre páginas** con selector de página

### Módulo de Categorías

- Listado completo de categorías
- Visualización en tabla responsive
- Integración con artículos

### Módulo de Usuarios

- **Gestión de usuarios** (requiere autenticación)
- **Ruta protegida** con RequireAuth HOC
- Roles: Jefe y Empleado

### Sistema de Autenticación

- **Login** con usuario y contraseña
- **Tokens JWT** (Access Token y Refresh Token)
- **Almacenamiento en SessionStorage**
- **Logout** con limpieza de sesión
- **Redirección automática** a login en rutas protegidas
- **Interceptores HTTP** para inyección automática de tokens

### Modal Dialog

- **Alertas personalizables** con diferentes tipos (info, success, danger, warning)
- **Confirmaciones** con dos botones configurables
- **Bloqueo de pantalla** durante operaciones asíncronas
- **Servicio centralizado** para llamadas desde cualquier componente

## 🔌 Integración con Backend

El frontend se conecta a la API REST del backend ubicado en:

```
https://labsys.frc.utn.edu.ar/dds-backend-2025
```

### Endpoints Consumidos

- `POST /api/login` - Autenticación de usuarios
- `GET /api/articulos` - Lista artículos con filtros y paginación
- `GET /api/articulos/:id` - Obtiene un artículo
- `POST /api/articulos` - Crea un artículo
- `PUT /api/articulos/:id` - Modifica un artículo
- `DELETE /api/articulos/:id` - Activa/desactiva un artículo
- `GET /api/categorias` - Lista categorías
- `GET /api/usuarios` - Lista usuarios

## ⚙️ Instalación y Configuración

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn
- Backend API en ejecución

### Pasos de Instalación

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd paso-a-paso-frontend
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Configurar URL del backend**
   Editar el archivo `src/config.js` si es necesario:

```javascript
const urlServidor = "https://labsys.frc.utn.edu.ar/dds-backend-2025";
```

4. **Iniciar en modo desarrollo**

```bash
npm run dev
```

La aplicación se ejecutará en `http://localhost:5173`

5. **Build para producción**

```bash
npm run build
```

6. **Preview de build**

```bash
npm run preview
```

## 🔐 Autenticación

### Usuarios de Prueba

| Usuario | Contraseña | Rol      |
| ------- | ---------- | -------- |
| admin   | 123        | jefe     |
| juan    | 123        | empleado |

### Flujo de Autenticación

1. Usuario ingresa credenciales en `/login/:componentFrom`
2. Sistema envía POST a `/api/login`
3. Backend retorna `accessToken` y `refreshToken`
4. Tokens se almacenan en `sessionStorage`
5. Interceptor HTTP inyecta el `accessToken` en cada request
6. Componente `RequireAuth` protege rutas privadas
7. Logout limpia `sessionStorage` y redirige a inicio

## 🎨 Componentes Principales

### Articulos.jsx

Componente maestro que orquesta el ABM completo de artículos, manejando los estados de Listado, Alta, Baja, Modificación y Consulta.

### ArticulosBuscar.jsx

Formulario con campos de búsqueda y filtros para nombre y estado activo.

### ArticulosListado.jsx

Tabla responsive con paginación, botones de acciones (Consultar, Modificar, Activar/Desactivar) y navegación entre páginas.

### ArticulosRegistro.jsx

Formulario con React Hook Form para crear o modificar artículos. Incluye validaciones, selección de categorías y formato de fechas con Moment.js.

### RequireAuth.jsx

Higher-Order Component que protege rutas verificando si existe un usuario logueado. Redirige a login si no hay sesión activa.

### ModalDialog.jsx

Modal de Bootstrap controlado por servicio para mostrar alertas, confirmaciones y bloqueo de pantalla durante operaciones asíncronas.

## 🔧 Servicios

### http.service.js

Cliente Axios configurado con interceptores para:

- Inyectar automáticamente el JWT en cada request
- Bloquear pantalla durante peticiones
- Manejar errores HTTP (401, 403, 500)
- Mostrar mensajes de error personalizados

### auth.service.js

Gestiona la autenticación:

- Login con credenciales
- Logout y limpieza de sesión
- Obtener usuario logueado
- Patrón Observer para cambios de usuario

### modalDialog.service.js

Servicio singleton para controlar el ModalDialog:

- Alert para notificaciones
- Confirm para confirmaciones
- BloquearPantalla para loading

## 📦 Scripts Disponibles

```json
{
  "dev": "vite", // Servidor desarrollo con HMR
  "build": "vite build", // Build optimizado para producción
  "lint": "eslint .", // Análisis de código con ESLint
  "preview": "vite preview" // Preview del build de producción
}
```

## 🎨 Características de UX/UI

- **Diseño Responsive** adaptable a móviles, tablets y desktop
- **Tablas Bootstrap** con hover y bordes
- **Botones con iconos** de FontAwesome
- **Formularios validados** con mensajes de error
- **Loading spinner** durante peticiones HTTP
- **Modales** para confirmaciones y alertas
- **Paginación visual** con selector de página
- **Navegación intuitiva** con React Router
- **Footer y Menu** consistentes en todas las páginas

## 🔄 Patrones de Diseño Implementados

- **Component-Based Architecture** - Componentes reutilizables
- **Service Layer Pattern** - Lógica de negocio en servicios
- **Observer Pattern** - En auth.service para cambios de usuario
- **HOC Pattern** - RequireAuth para rutas protegidas
- **Interceptor Pattern** - En http.service para requests/responses
- **Singleton Pattern** - En modalDialog.service

## 🚀 Optimizaciones

- **Vite** para builds ultrarrápidos
- **React 19** con mejoras de rendimiento
- **Lazy Loading** potencial para rutas
- **Tree Shaking** automático con Vite
- **Fast Refresh** en desarrollo
- **CSS Modular** para estilos component-scoped

## 👨‍💻 Autor

Desarrollado como proyecto académico para la materia Desarrollo de Software.

## 📄 Licencia

Privado - Proyecto educativo

---

⭐ Si este proyecto te fue útil, no olvides darle una estrella en GitHub!
