import Student from "../models/Student.js";
import Subscription from "../models/Subscription.js"

export const getSubscription = async (req, res, next) => {
    try {
        const data = await Subscription.find({}).populate("student_id")
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu gói học thành công",
            data
        })

    } catch (error) {
        console.error(error);
        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu gói học thất bại"
        })
    }
}
export const getSubscriptionById = async (req, res, next) => {
    try {
        const { id } = req.params
        const data = await Subscription.findById(id).populate("student_id")
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu gói học thành công",
            total_sessions: data.total_sessions,
            used_sessions: data.used_sessions
        })

    } catch (error) {
        console.error(error);
        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu gói học thất bại"
        })
    }
}


export const createSubscription = async (req, res, next) => {
  try {
    const { student_id, package_name, start_date, end_date, total_sessions } = req.body;

    const subscriptionData = {
      student_id,
      package_name,
      start_date,
      end_date,
      total_sessions,
      used_sessions: 0,
    };

    const subscription = await Subscription.create(subscriptionData);

    const student = await Student.findById(student_id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Học sinh không tồn tại",
      });
    }

    student.subscriptions.push(subscription._id);
    await student.save();

    res.status(201).json({
      success: true,
      message: "Khởi tạo gói học thành công và cập nhật học sinh",
      data: subscription,
    });
  } catch (error) {
    console.error(error);

    next({
      status: 500,
      success: false,
      message: "Khởi tạo gói học thất bại",
    });
  }
};


export const useSubscription = async (req, res, next) => {
    try {
        const { id } = req.params
        const subcription = await Subscription.findById(id)
        if (!subcription) {
            return res.status(404).json({ message: "Gói học không tồn tại!" })
        }

        if (subcription.used_sessions >= subcription.total_sessions) {
            return res.status(400).json({ message: "Đã hoàn thành hết các buổi học trong gói" })
        }

        subcription.used_sessions += 1

        await subcription.save()
        res.status(201).json({
            success: true,
            message: "Lấy dữ liệu gói học thành công",
            data: subcription
        })

    } catch (error) {
        console.error(error);
        next({
            status: 500,
            success: false,
            message: "Lấy dữ liệu gói học thất bại"
        })
    }
}