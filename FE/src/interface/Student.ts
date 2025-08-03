import type { IClass } from "./Class";
import type { IParent } from "./Parent";
import type { ISubscription } from "./Subscription";

export interface IStudent {
  _id: string;
  name: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  current_grade: string;
  parent_id: IParent;  
  classes: IClass[];
  subscriptions:ISubscription[]
}
