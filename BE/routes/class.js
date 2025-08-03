import { Router } from "express";
import { createClass, getClass } from "../controllers/class.js";
import { validBodyRequest } from "../middleware/validBodyRequest.js";
import classValidation from "../validations/class.js";
import { registerStudentToClass } from "../controllers/classRegistration.js";

const routeClass = Router()

routeClass.get('/',getClass)
routeClass.post('/:class_id/register',registerStudentToClass)

routeClass.use(validBodyRequest(classValidation))
routeClass.post('/',createClass)

export default routeClass