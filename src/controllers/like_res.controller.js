import { like_res_service } from "../services/like_res.service.js";

export const like_res_controller = {
    // lấy toàn bộ like
    getAllLikes: async (req, res, next) => {
        try {
            const like_res = await like_res_service.getAllLikes();

            res.status(200).json({
                message: "Lấy toàn bộ danh sách like thành công",
                data: like_res,
            });
        } catch (error) {
            next(error);
        }
    },
    //  like nhà hàng
    likeRestaurant: async (req, res, next) => {
        try {
            const { user_id, res_id } = req.body;

            const result = await like_res_service.likeRestaurant(user_id, res_id);

            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    },
    // unlike nhà hàng
    unlikeRestaurant: async (req, res, next) => {
        try {
            const { user_id, res_id } = req.body;

            const result = await like_res_service.unlikeRestaurant(user_id, res_id);

            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    },
    // lấy like theo nhà hàng
    getLikesByRestaurant: async (req, res, next) => {
        try {
            const { res_id } = req.params;

            const result = await like_res_service.getLikesByRestaurant(res_id);

            res.status(200).json({
                message: "Lấy danh sách like theo nhà hàng thành công",
                data: result,
            });
        } catch (error) {
            next(error);
        }
    },

    getLikesByUser: async (req, res, next) => {
        try {
            const { user_id } = req.params;

            const result = await like_res_service.getLikesByUser(user_id);

            res.status(200).json({
                message: "Lấy danh sách like theo user thành công",
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }
};