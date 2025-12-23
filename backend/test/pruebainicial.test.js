import request from "supertest";
import app from "../index.js";

describe("Ejemplo simple, test que no falla", () => {
  it("Simplemente compruebo si true === true", () => {
    expect(true).toBe(true);
  });
});

describe("GET Backend inicial", () => {
  it("Debería devolver el texto de bienvenida", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toEqual(200);
    expect(res.text).toEqual("Backend inicial dds-backend!");
  });
});

describe("GET 404", () => {
  it("Debería devolver error 404 para ruta inexistente", async () => {
    const res = await request(app).get("/urlinexistente");
    expect(res.statusCode).toEqual(404);
  });
});
