import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Nurse } from '../../shared/models/nurse.model.';

@Injectable({
  providedIn: 'root',
})
export class NurseHttpService extends GenericCrudHttpService<Nurse> {
  private readonly mainPath = 'nurse';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}