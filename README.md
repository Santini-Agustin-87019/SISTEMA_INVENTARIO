# Backend - API REST para Gestión de Artículos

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
