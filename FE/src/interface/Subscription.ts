import type { IStudent } from "./Student";

export interface ISubscription {
  _id: string;
  student_id: IStudent; 
  package_name: string;
  start_date: string;
  end_date: string;
  total_sessions: number;
  used_sessions: number;
}
