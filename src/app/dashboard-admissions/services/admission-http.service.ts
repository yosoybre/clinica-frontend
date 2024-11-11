import { inject, Injectable } from '@angular/core';
import { Admission } from '../../shared/models/admission.model';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api/api.service';

@Injectable({
  providedIn: 'root',
})
export class AdmissionHttpService extends GenericCrudHttpService<Admission> {
  private readonly mainPath = 'admission';
  private readonly requestService = inject(ApiService);

  constructor() {
    super();
    this.setPath(this.mainPath);
  }

  public register(personId: string, body: any): Observable<any> {
    return this.requestService.post(`admission/${personId}`, body);
  }

  public discharge(
    admissionId: string,
    body: any,
  ): Observable<{ message: string; data: Admission }> {
    return this.requestService.put(`admission/discharge/${admissionId}`, body);
  }
}
