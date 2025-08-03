import { Router } from "express";
import { createParent, getParent, getParentById } from "../controllers/parent.js";
import parentValidation from "../validations/parent.js";
import { validBodyRequest } from "../middleware/validBodyRequest.js";

const routeParent = Router()

routeParent.get('/',getParent)
routeParent.get('/:id',getParentById)

//Validate
routeParent.use(validBodyRequest(parentValidation))
routeParent.post('/',createParent)

export default routeParent