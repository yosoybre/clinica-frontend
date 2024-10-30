import { Person } from './person.model';
import { User } from './user.model';

export interface Profile {
  person: Person; // Objeto de tipo Person
  user: User; // Objeto de tipo User
}
