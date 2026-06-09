import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const FoodType = sequelize.define(
  "food_types",
  {
    type_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    type_name: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "food_types",
    timestamps: false,
  }
);

export default FoodType;