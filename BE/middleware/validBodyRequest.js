export const validBodyRequest = (schema) => async (req, res, next) => {
    try {
        const { error } = await schema.validate(req.body, { abortEarly: false });
        if (error) {
            console.log('Lỗi xác thực:', error.details);
            const errors = error.details.map((err) => err.message);
            return res.status(400).json({
                message: "Dữ liệu yêu cầu không hợp lệ",
                errors,
            });
        }
        next();
    } catch (error) {
        console.error(error);
        next(error);
    }
};
