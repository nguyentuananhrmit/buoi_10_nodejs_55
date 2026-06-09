import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";

const LikeRes = sequelize.define(
  "like_res",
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

    date_like: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "like_res",
    timestamps: false,
  }
);

export default LikeRes;