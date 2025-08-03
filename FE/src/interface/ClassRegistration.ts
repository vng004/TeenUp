import type { IClass } from "./Class";
import type { IStudent } from "./Student";

export interface IClassRegistration {
  _id: string;
  class_id: IClass;  
  student_id: IStudent; 
}
