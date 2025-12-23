import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";

// Crear servidor
const app = express();
app.use(express.json());
app.use(cors());

// Importar inicialización de base de datos (con .js)
import inicializarBase from "./models/inicializarBase.js";

// Importar Rutas (con .js)
import categoriasmockRouter from "./routes/categoriasmock.js";
import categoriasRouter from "./routes/categorias.js";
import articulosRouter from "./routes/articulos.js";
import seguridadRouter from "./routes/seguridad.js";
import usuariosRouter from "./routes/usuarios.js";

// Controlar ruta inicio
app.get("/", (req, res) => {
  res.send("Backend inicial dds-backend!");
});

// Vincular rutas
app.use(categoriasmockRouter);
app.use(categoriasRouter);
app.use(articulosRouter);
app.use(seguridadRouter);
app.use(usuariosRouter);

// Levantar servidor
const port = 3000;
inicializarBase().then(() => {
  app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
  });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = 3000;
  inicializarBase().then(() => {
    app.listen(port, () => {
      console.log(`sitio escuchando en el puerto ${port}`);
    });
  });
}

export default app;
