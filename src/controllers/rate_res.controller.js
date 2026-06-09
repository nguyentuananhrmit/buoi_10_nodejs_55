import { rate_res_service } from "../services/rate_res.service.js"
export const rate_res_controller = {
    // lấy toàn bộ đánh giá
    getAllRates: async (req, res, next) => {
        try {
            const rate_res = await rate_res_service.getAllRates();

            res.status(200).json({
                message: "Lấy toàn bộ danh sách đánh giá thành công",
                data: rate_res,
            });
        } catch (error) {
            next(error);
        }
    },
    // thêm đánh giá nhà hàng
    rateRestaurant: async (req, res, next) => {
        try {
            const { user_id, res_id, amount } = req.body;

            const result = await rate_res_service.rateRestaurant(
                user_id,
                res_id,
                amount
            );

            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },
    // lấy đánh giá theo nhà hàng
    getRatesByRestaurant: async (req, res, next) => {
        try {
            const { res_id } = req.params;

            const result = await rate_res_service.getRatesByRestaurant(res_id);

            res.status(200).json({
                message: "Lấy danh sách đánh giá theo nhà hàng thành công",
                data: result,
            });
        } catch (error) {
            next(error);
        }
    },
    // lấy đánh giá theo user
    getRatesByUser: async (req, res, next) => {
        try {
            const { user_id } = req.params;

            const result = await rate_res_service.getRatesByUser(user_id);

            res.status(200).json({
                message: "Lấy danh sách đánh giá theo user thành công",
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

}