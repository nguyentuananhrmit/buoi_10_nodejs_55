import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const SubFood = sequelize.define(
  "sub_foods",
  {
    sub_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    sub_name: {
      type: DataTypes.STRING,
    },

    sub_price: {
      type: DataTypes.FLOAT,
    },

    food_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "foods",
        key: "food_id",
      },
    },
  },
  {
    tableName: "sub_foods",
    timestamps: false,
  }
);

export default SubFood;