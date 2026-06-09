import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const RateRes = sequelize.define(
  "rate_res",
  {
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: "users",
        key: "user_id",
      },
    },

    res_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: "restaurants",
        key: "res_id",
      },
    },

    amount: {
      type: DataTypes.INTEGER,
    },

    date_rate: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "rate_res",
    timestamps: false,
  }
);

export default RateRes;