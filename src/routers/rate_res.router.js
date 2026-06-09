import express from "express"
import { rate_res_controller } from "../controllers/rate_res.controller.js";

const rate_res_router = express();
// lấy toàn bộ đánh giá
rate_res_router.get("/list-rate-res", rate_res_controller.getAllRates);

// thêm đánh giá nhà hàng
rate_res_router.post("/", rate_res_controller.rateRestaurant);

// lấy đánh giá theo nhà hàng
rate_res_router.get(
  "/restaurants/:res_id",
  rate_res_controller.getRatesByRestaurant
);
// lấy đánh giá theo user
rate_res_router.get("/users/:user_id", rate_res_controller.getRatesByUser);

export default rate_res_router