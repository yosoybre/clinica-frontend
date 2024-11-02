// confirmation-modal.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';

@Injectable({
  providedIn: 'root',
})
export class CatalogHttpService extends GenericCrudHttpService<any> {
  private readonly mainPath = 'catalog';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }

  getMedicalSpecialities(): Observable<{data: string[]}> {
    return this.apiService.get(`${this.mainPath}/medical-speciality`)
  }
}
