import { Sequelize } from "sequelize";

const sequelize = new Sequelize("fundedindia", "root", "password", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

export default sequelize;
