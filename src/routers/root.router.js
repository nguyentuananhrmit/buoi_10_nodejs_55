import express from "express";
import like_res_router from "./like_res.router.js";
import rate_res_router from "./rate_res.router.js";
import order_router from "./order_router.js";

const rootRouter = express.Router();

rootRouter.use("/like-res", like_res_router);
rootRouter.use("/rate-res", rate_res_router);
rootRouter.use("/orders", order_router);

export default rootRouter;