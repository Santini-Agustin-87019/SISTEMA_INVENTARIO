import sequelize from "./models/configurarSequelize.js";

afterAll(async () => {
  await sequelize.close();
});
