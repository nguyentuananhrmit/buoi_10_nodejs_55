import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const Order = sequelize.define(
  "orders",
  {
    order_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "users",
        key: "user_id",
      },
    },

    food_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "foods",
        key: "food_id",
      },
    },

    amount: {
      type: DataTypes.INTEGER,
    },

    code: {
      type: DataTypes.STRING,
    },

    arr_sub_id: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "orders",
    timestamps: false,
  }
);

export default Order;