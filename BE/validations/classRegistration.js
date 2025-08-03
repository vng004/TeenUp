import Joi from "joi";

const classRegistrationValidation = Joi.object({
    class_id: Joi.string().required(),
    student_id: Joi.string().required()
});

export default classRegistrationValidation 