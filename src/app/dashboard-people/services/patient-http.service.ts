import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Patient } from '../../shared/models/patient-model';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class PatientHttpService extends GenericCrudHttpService<Patient> {
  constructor() {
    super();
    this.setPath('patient');
  }

  public count(): Observable<any> {
    return this.apiService.get(`patient/count`);
  }
}