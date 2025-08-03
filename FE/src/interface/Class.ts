import type { IStudent } from "./Student";

export interface IClass {
  _id: string;
  name: string;
  subject: string;
  day_of_week: string;
  time_slot: string;
  teacher_name: string;
  max_students: number;
  students:IStudent[]
}
