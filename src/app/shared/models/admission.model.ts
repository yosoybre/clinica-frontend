import { Person } from "./person.model";
import { Room } from "./room.model";

export type AdmissionStatus = 'active' | 'finished' | 'deleted';

export interface Admission {
  _id: string;
  patient_id: string; 
  doctor_id: string;
  room_id: string;
  admissioned_at?: string;
  admissioned_time?: string;
  reason: string;
  observations?: string;
  status: AdmissionStatus;
  patient: Person;
  doctor: Person,
  room: Room;
}
