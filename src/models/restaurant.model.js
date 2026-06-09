import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const Restaurant = sequelize.define(
  "restaurants",
  {
    res_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    res_name: {
      type: DataTypes.STRING,
    },

    image: {
      type: DataTypes.STRING,
    },

    desc: {
      type: DataTypes.STRING,
      field: "desc",
    },
  },
  {
    tableName: "restaurants",
    timestamps: false,
  }
);

export default Restaurant;