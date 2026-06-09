import { Sequelize } from "sequelize";

const sequelize = new Sequelize("mysql://root:12345@localhost:3308/buoi_10");
try {
  await sequelize.authenticate();
  console.log('sequelize connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
export default sequelize