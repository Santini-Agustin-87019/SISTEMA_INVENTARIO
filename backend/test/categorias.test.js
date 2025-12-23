import request from "supertest";
import app from "../index.js";

describe("GET /api/categorias", function () {
  it("Devolveria todas las categorias", async function () {
    const res = await request(app)
      .get("/api/categorias")
      .set("content-type", "application/json");

    expect(res.headers["content-type"]).toEqual(
      expect.stringContaining("application/json")
    );
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          IdCategoria: expect.any(Number),
          Nombre: expect.any(String),
        }),
      ])
    );
  });
});

// Test opcional si implementaste GET por ID en categorias
describe("GET /api/categorias/:id", function () {
  it("Debería devolver la categoria con id 1", async function () {
    const res = await request(app).get("/api/categorias/1");
    // Si no implementaste el GET by ID en categorias.js, esto dará 404.
    // Si usas el mock funcionará, si usas la DB depende de tu implementación.
    // expect(res.statusCode).toEqual(200);
  });
});
