import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api/api.service';
import { Person } from '../../shared/models/person.model';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';

@Injectable({
  providedIn: 'root',
})
export class PersonHttpService extends GenericCrudHttpService<Person> {
  constructor(apiService: ApiService) {
    super();
    this.setPath('person');
  }
}