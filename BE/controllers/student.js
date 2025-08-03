import Parent from "../models/Parent.js";
import Student from "../models/Student.js"

export const getStudent = async (req, res, next) => {
    try {
        const data = await Student.find({}).populate('parent_id').populate('classes').populate('subscriptions')
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu học sinh thành công",
            data
        })
    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu học sinh thất bại"
        })
    }
}

export const getStudentById = async (req, res, next) => {
    try {
        const { id } = req.params
        const data = await Student.findById(id).populate('parent_id').populate('classes').populate('subscriptions');
        if (!data) {
            return res.status(404).json({
                success: false,
                message: `Không tìm thấy học sinh với id=${id}`
            })
        }
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu học sinh thành công",
            data
        })
    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu học sinh thất bại"
        })
    }
}

export const createStudent = async (req, res, next) => {
    try {
        const { parent_id, name, dob, gender, current_grade } = req.body;

        const parent = await Parent.findById(parent_id);
        if (!parent) {
            return res.status(404).json({ message: 'Phụ huynh không tồn tại' });
        }

        const newStudent = new Student({
            name,
            dob,
            gender,
            current_grade,
            parent_id
        });

        await newStudent.save();

        parent.students.push(newStudent._id);
        await parent.save();

        res.status(201).json({
            success: true,
            message: "Thêm mới học sinh thành công",
            data: newStudent
        });
    } catch (error) {
        console.error(error);

        next({
            status: 500,
            success: false,
            message: "Thêm mới học sinh thất bại",
            error: error.message
        });
    }
};

