import Joi from "joi"
const studentValidation  = Joi.object({
    name: Joi.string().required(),
    dob: Joi.string().required(),
    gender: Joi.string().valid('Male', 'Female', 'Other').required(),
    current_grade: Joi.string(),
    parent_id: Joi.string().required()
})
export default studentValidation 