import sequelize from "./configurarSequelize.js";
import categorias from "./categoriasModel.js";
import articulos from "./articulosModel.js";
import usuarios from "./usuariosModel.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function inicializarBase() {
  try {
    const archivo = path.join(__dirname, "../.data/pymes.db");

    if (fs.existsSync(archivo)) {
      return; // Si existe, no hacemos nada
    }

    await sequelize.sync({ force: true }); // Crea las tablas

    await DatosCategorias();
    await DatosArticulos();
    await DatosUsuarios();

    console.log("Base de datos inicializada y datos de prueba creados.");
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error);
  }
}

async function DatosArticulos() {
  await articulos.bulkCreate([
    {
      IdArticulo: 1,
      Nombre: "KIT DIRECT TV PREPA 0.60MT",
      Precio: 299.0,
      CodigoDeBarra: "0779815559001",
      IdCategoria: 10,
      Stock: 329,
      FechaAlta: "2017-01-19",
      Activo: true,
    },
    {
      IdArticulo: 2,
      Nombre: 'LED 24" ILO HD DIGITAL',
      Precio: 2999.0,
      CodigoDeBarra: "0779696260024",
      IdCategoria: 10,
      Stock: 169,
      FechaAlta: "2017-01-30",
      Activo: true,
    },
    {
      IdArticulo: 3,
      Nombre: 'LED 32" BGH SMART TV',
      Precio: 5405.0,
      CodigoDeBarra: "0779688540117",
      IdCategoria: 10,
      Stock: 650,
      FechaAlta: "2017-01-18",
      Activo: true,
    },
    // ... puedes agregar más datos del PDF si gustas ...
  ]);
}

async function DatosCategorias() {
  await categorias.bulkCreate([
    { IdCategoria: 1, Nombre: "ACCESORIOS" },
    { IdCategoria: 2, Nombre: "AUDIO" },
    { IdCategoria: 3, Nombre: "CELULARES" },
    { IdCategoria: 4, Nombre: "CUIDADO PERSONAL" },
    { IdCategoria: 5, Nombre: "DVD" },
    { IdCategoria: 6, Nombre: "FOTOGRAFIA" },
    { IdCategoria: 7, Nombre: "FRIO-CALOR" },
    { IdCategoria: 8, Nombre: "GPS" },
    { IdCategoria: 9, Nombre: "INFORMATICA" },
    { IdCategoria: 10, Nombre: "LED - LCD" },
  ]);
}

async function DatosUsuarios() {
  await usuarios.bulkCreate([
    { IdUsuario: 1, Nombre: "admin", Clave: "123", Rol: "jefe" },
    { IdUsuario: 2, Nombre: "juan", Clave: "123", Rol: "empleado" },
    { IdUsuario: 3, Nombre: "ana", Clave: "ana123", Rol: "empleado" },
  ]);
}

export default inicializarBase;
