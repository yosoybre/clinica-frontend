import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Receptionist } from '../../shared/models/receptionist.model';

@Injectable({
  providedIn: 'root',
})
export class ReceptionistHttpService extends GenericCrudHttpService<Receptionist> {
  private readonly mainPath = 'receptionist';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}