import Joi from 'joi'
const parentValidation = Joi.object({
    name: Joi.string().required(),
    phone: Joi.string().required(),
    email: Joi.string().email().required()

});
export default parentValidation 