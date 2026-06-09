import LikeRes from "../models/like_res.model.js";

export const like_res_service = {
    // lấy toàn bộ like
    getAllLikes: async () => {
        const data = await LikeRes.findAll();

        return data;
    },
    //  like nhà hàng
    likeRestaurant: async (user_id, res_id) => {
        const checkLike = await LikeRes.findOne({
            where: {
                user_id,
                res_id,
            },
        });

        if (checkLike) {
            return {
                message: "User đã like nhà hàng này rồi",
                data: checkLike,
            };
        }

        const newLike = await LikeRes.create({
            user_id,
            res_id,
            date_like: new Date(),
        });

        return {
            message: "Like nhà hàng thành công",
            data: newLike,
        };
    },
    // unlike nhà hàng
    unlikeRestaurant: async (user_id, res_id) => {
        const checkLike = await LikeRes.findOne({
            where: {
                user_id,
                res_id,
            },
        });

        if (!checkLike) {
            return {
                message: "User chưa like nhà hàng này nên không thể unlike",
                data: null,
            };
        }

        await LikeRes.destroy({
            where: {
                user_id,
                res_id,
            },
        });

        return {
            message: "Unlike nhà hàng thành công",
            data: {
                user_id,
                res_id,
            },
        };
    },
    // lấy like theo nhà hàng
    getLikesByRestaurant: async (res_id) => {
        const data = await LikeRes.findAll({
            where: {
                res_id: Number(res_id),
            },
        });

        return data;
    },
    getLikesByUser: async (user_id) => {
        const data = await LikeRes.findAll({
            where: {
                user_id: Number(user_id),
            },
        });

        return data;
    }
};