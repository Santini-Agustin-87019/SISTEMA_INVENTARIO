import { Router } from "express";
const router = Router();
import categorias from "../models/categoriasModel.js";

// Obtener todas las categorías
router.get("/api/categorias", async (req, res) => {
  try {
    const categoriass = await categorias.findAll();
    res.json(categoriass);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener las categorías" });
  }
});

export default router;
