import Student from "../models/Student.js";
import Class from "../models/Class.js";
import ClassRegistration from "../models/ClassRegistration.js";

export const registerStudentToClass = async (req, res, next) => {
    try {
        const { class_id } = req.params;
        const { student_id } = req.body;

        const classInstance = await Class.findById(class_id);
        if (!classInstance) {
            return res.status(404).json({
                message: "Lớp học không tồn tại"
            });
        }

        const student = await Student.findById(student_id);
        if (!student) {
            return res.status(404).json({ message: 'Học sinh không tồn tại' });
        }

        const conflict = await ClassRegistration.findOne({ student_id, class_id });
        if (conflict) {
            return res.status(400).json({
                message: "Học sinh này đã có trong danh sách lớp học"
            });
        }

        const registeredStudents = await ClassRegistration.countDocuments({ class_id });
        if (registeredStudents >= classInstance.max_students) {
            return res.status(400).json({ message: 'Lớp học đã đầy' });
        }

        const existingClass = await ClassRegistration.findOne({
            student_id,
            class_id: { $ne: class_id }
        }).populate('class_id');

        if (existingClass && existingClass.class_id.time_slot === classInstance.time_slot) {
            return res.status(400).json({ message: "Học sinh đã có lớp khác vào giờ này" });
        }

        const registration = new ClassRegistration({ student_id, class_id });
        await registration.save();

        student.classes.push(class_id);
        await student.save();

        classInstance.students.push(student_id);
        await classInstance.save();

        res.status(201).json({
            message: "Đăng ký lớp học thành công!",
            registration
        });

    } catch (error) {
        console.error(error);
        next({
            status: 500,
            success: false,
            message: "Đăng ký học sinh vào lớp thất bại!",
            error: error.message
        });
    }
};
