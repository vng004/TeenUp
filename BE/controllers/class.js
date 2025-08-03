import Class from "../models/Class.js";

export const getClass = async (req, res, next) => {
    try {
        const { day } = req.query;

        const data = await Class.find({ day_of_week: { $regex: new RegExp(day, 'i') } }).populate('students');

        res.status(200).json({
            success: true,
            message: "Lấy dữ liệu lớp học thành công!",
            data,
        });
    } catch (error) {
        console.error(error);
        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu lớp học thất bại!",
            error: error.message,
        });
    }
};


export const createClass = async (req, res, next) => {
    try {
        const data = await Class.create(req.body)
        res.status(201).json({
            success: true,
            message: "Thêm mới lớp học thành công!",
            data
        })

    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Thêm mới lớp học thất bại!",
            error: error.message
        })
    }
}