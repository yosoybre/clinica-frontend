import { Person } from "./person.model";
import { Room } from "./room.model";

export type AdmissionStatus = 'active' | 'finished' | 'deleted';

export interface Admission {
  _id: string;
  patient_id: {_id: string, full_name: string}; 
  doctor_id: {_id: string, full_name: string};
  room_id: {_id: string, number: string};
  admissioned_at?: string;
  admissioned_time?: string;
  reason: string;
  observations?: string;
  status: AdmissionStatus;
  patient: Person;
  doctor: Person,
  room: Room;
  finished_at?: string;
  finished_time?: string;
}
