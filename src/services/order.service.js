import Order from "../models/order.model.js";

export const order_service = {
    // user đặt món
    createOrder: async (user_id, food_id, amount, code, arr_sub_id) => {
        const newOrder = await Order.create({
            user_id,
            food_id,
            amount,
            code,
            arr_sub_id,
        });

        return {
            message: "Đặt món thành công",
            data: newOrder,
        };
    },
};