import express from "express"
import { order_controller } from "../controllers/order.controller.js";
const order_router = express.Router();
// user đặt món
order_router.post("/", order_controller.createOrder);
export default order_router