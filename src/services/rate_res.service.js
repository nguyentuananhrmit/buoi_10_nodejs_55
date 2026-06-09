import RateRes from "../models/rate_res.model.js";

export const rate_res_service = {
    // lấy toàn bộ đánh giá
    getAllRates: async () => {
        const data = await RateRes.findAll();

        return data;
    },
    // thêm đánh giá nhà hàng
    rateRestaurant: async (user_id, res_id, amount) => {
        const checkRate = await RateRes.findOne({
            where: {
                user_id,
                res_id,
            },
        });

        if (checkRate) {
            return {
                message: "User đã đánh giá nhà hàng này rồi",
                data: checkRate,
            };
        }

        const newRate = await RateRes.create({
            user_id,
            res_id,
            amount,
            date_rate: new Date(),
        });

        return {
            message: "Đánh giá nhà hàng thành công",
            data: newRate,
        };
    },
    // lấy đánh giá theo nhà hàng
    getRatesByRestaurant: async (res_id) => {
        const data = await RateRes.findAll({
            where: {
                res_id: Number(res_id),
            },
        });

        return data;
    },
    // lấy đánh giá theo user
    getRatesByUser: async (user_id) => {
        const data = await RateRes.findAll({
            where: {
                user_id: Number(user_id),
            },
        });

        return data;
    }

}