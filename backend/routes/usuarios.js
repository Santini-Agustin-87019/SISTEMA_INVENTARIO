import express from "express";
import usuarios from "../models/usuariosModel.js";
import { authenticateJWT } from "../auth.js"; // Importamos el middleware de seguridad

const router = express.Router();

// GET: Obtener todos los usuarios (Con Seguridad JWT)
router.get("/api/usuarios", authenticateJWT, async function (req, res, next) {
  try {
    // si llego hasta acá, es porque el token es válido y esta autenticado
    
    // ahora controlamos autorización, segun el rol
    const user = res.locals.user;
    if (user.rol !== "jefe") {
      return res.status(403).json({ message: "usuario no autorizado!" });
    }

    const items = await usuarios.findAll({
        attributes: ["IdUsuario", "Nombre", "Rol"] // Solo devolvemos campos seguros, no la clave
    });
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los usuarios" });
  }
});

export default router;