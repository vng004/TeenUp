import { Router } from "express";
import { createStudent, getStudent, getStudentById } from "../controllers/student.js";
import { validBodyRequest } from "../middleware/validBodyRequest.js";
import studentValidation from "../validations/student.js";

const routeStudent = Router()

routeStudent.get('/',getStudent)
routeStudent.get('/:id',getStudentById)

routeStudent.use(validBodyRequest(studentValidation))
routeStudent.post('/',createStudent)

export default routeStudent