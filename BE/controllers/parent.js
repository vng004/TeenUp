import Parent from "../models/Parent.js";

export const getParent = async (req, res, next) => {
    try {
        const data = await Parent.find({}).populate("students")
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu phụ huynh thành công!",
            data
        })
    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu phụ huynh thất bại!",
            error: error.message
        })
    }
}
export const getParentById = async (req, res, next) => {
    try {
        const { id } = req.params
        const data = await Parent.findById(id).populate("students")
        if (!data) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy phụ huynh với id=${id}`
            });
        }
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu phụ huynh thành công!",
            data
        })
    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu phụ huynh thất bại!",
            error: error.message
        })
    }
}
export const createParent = async (req, res, next) => {
    try {
        const data = await Parent.create(req.body)
        res.status(201).json({
            success: true,
            message: "Thêm mới phụ huynh thành công!",
            data
        })

    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Thêm mới phụ huynh thất bại!",
            error: error.message
        })
    }
}