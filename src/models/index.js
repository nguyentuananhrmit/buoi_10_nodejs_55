import User from "./user.model.js";
import Restaurant from "./restaurant.model.js";
import FoodType from "./food_type.model.js";
import Food from "./food.model.js";
import SubFood from "./sub_food.model.js";
import Order from "./order.model.js";
import LikeRes from "./like_res.model.js";
import RateRes from "./rate_res.model.js";

// food_types 1 - n foods
FoodType.hasMany(Food, {
  foreignKey: "type_id",
  as: "foods",
});

Food.belongsTo(FoodType, {
  foreignKey: "type_id",
  as: "food_type",
});

// foods 1 - n sub_foods
Food.hasMany(SubFood, {
  foreignKey: "food_id",
  as: "sub_foods",
});

SubFood.belongsTo(Food, {
  foreignKey: "food_id",
  as: "food",
});

// users 1 - n orders
User.hasMany(Order, {
  foreignKey: "user_id",
  as: "orders",
});

Order.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

// foods 1 - n orders
Food.hasMany(Order, {
  foreignKey: "food_id",
  as: "orders",
});

Order.belongsTo(Food, {
  foreignKey: "food_id",
  as: "food",
});

// users 1 - n like_res
User.hasMany(LikeRes, {
  foreignKey: "user_id",
  as: "likes",
});

LikeRes.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

// restaurants 1 - n like_res
Restaurant.hasMany(LikeRes, {
  foreignKey: "res_id",
  as: "likes",
});

LikeRes.belongsTo(Restaurant, {
  foreignKey: "res_id",
  as: "restaurant",
});

// users 1 - n rate_res
User.hasMany(RateRes, {
  foreignKey: "user_id",
  as: "rates",
});

RateRes.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
});

// restaurants 1 - n rate_res
Restaurant.hasMany(RateRes, {
  foreignKey: "res_id",
  as: "rates",
});

RateRes.belongsTo(Restaurant, {
  foreignKey: "res_id",
  as: "restaurant",
});

export {
  User,
  Restaurant,
  FoodType,
  Food,
  SubFood,
  Order,
  LikeRes,
  RateRes,
};