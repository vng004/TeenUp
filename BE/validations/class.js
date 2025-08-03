import Joi from "joi"

const classValidation  = Joi.object({
    name: Joi.string().required(),
    subject: Joi.string().required(),
    day_of_week: Joi.string().valid('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday').required(),
    time_slot: Joi.string().required(),
    teacher_name: Joi.string().required(),
    max_students: Joi.number().min(1).required()
})

export default classValidation 