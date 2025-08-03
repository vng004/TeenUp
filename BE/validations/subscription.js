import Joi from "joi";
const subscriptionValidation = Joi.object({
    student_id: Joi.string().required(),
    package_name: Joi.string().required(),
    start_date: Joi.date().required(),
    end_date: Joi.date().required(),
    total_sessions: Joi.number().min(1).required(),
    used_sessions: Joi.number().min(0).default(0)
});
export default subscriptionValidation