import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const Food = sequelize.define(
  "foods",
  {
    food_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    food_name: {
      type: DataTypes.STRING,
    },

    image: {
      type: DataTypes.STRING,
    },

    price: {
      type: DataTypes.FLOAT,
    },

    desc: {
      type: DataTypes.STRING,
      field: "desc",
    },

    type_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "food_types",
        key: "type_id",
      },
    },
  },
  {
    tableName: "foods",
    timestamps: false,
  }
);

export default Food;