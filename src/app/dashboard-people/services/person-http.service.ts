import { inject, Injectable } from '@angular/core';
import { Person } from '../../shared/models/person.model';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { ApiService } from '../../core/services/api/api.service';
import { Observable } from 'rxjs';
import { Role } from '../../core/enums/role.enum';

@Injectable({
  providedIn: 'root',
})
export class PersonHttpService extends GenericCrudHttpService<Person> {
  private readonly requestService = inject(ApiService);
  constructor() {
    super();
    this.setPath('person');
  }

  public getRelation(personId: string, role: Role): Observable<any> {
    return this.requestService.get(`person/${personId}/${role}`);
  }
}
