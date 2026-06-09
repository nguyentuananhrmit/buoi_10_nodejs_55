import { order_service } from "../services/order.service.js";

export const order_controller = {
    // user đặt món
    createOrder: async (req, res, next) => {
        try {
            const { user_id, food_id, amount, code, arr_sub_id } = req.body;

            const result = await order_service.createOrder(
                user_id,
                food_id,
                amount,
                code,
                arr_sub_id
            );

            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },
};