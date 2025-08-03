import type { IStudent } from "./Student";

export interface IParent {
  _id: string;
  name: string;
  phone: string;
  email: string;
  students:IStudent[]
}
