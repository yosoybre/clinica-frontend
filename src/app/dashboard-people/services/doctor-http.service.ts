import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Doctor } from '../../shared/models/doctor.model';

@Injectable({
  providedIn: 'root',
})
export class DoctorHttpService extends GenericCrudHttpService<Doctor> {
  private readonly mainPath = 'doctor';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}