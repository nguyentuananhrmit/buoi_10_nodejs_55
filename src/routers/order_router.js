import express from "express"
import { order_controller } from "../controllers/order.controller.js";
const order_router = express.Router();
// user đặt món
order_router.post("/", order_controller.createOrder);
export default order_routergit init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/nguyentuananhrmit/buoi_10_nodejs_55.git
git push -u origin main