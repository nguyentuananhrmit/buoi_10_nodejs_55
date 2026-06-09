import express from "express"
import { like_res_controller } from "../controllers/like_res.controller.js";

const like_res_router = express.Router();
// lấy toàn bộ like
like_res_router.get("/list-like-res", like_res_controller.getAllLikes)



// like nhà hàng
like_res_router.post("/", like_res_controller.likeRestaurant);

// unlike nhà hàng
like_res_router.delete("/", like_res_controller.unlikeRestaurant);

// lấy like theo nhà hàng
like_res_router.get(
  "/restaurants/:res_id",
  like_res_controller.getLikesByRestaurant
);

// lấy like theo user
like_res_router.get("/users/:user_id", like_res_controller.getLikesByUser);
export default like_res_router