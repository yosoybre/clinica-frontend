import { inject, Injectable } from '@angular/core';
import { Admission } from '../../shared/models/admission.model';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { map, Observable } from 'rxjs';
import { ApiService } from '../../core/services/api/api.service';
import { LabAnalysis } from '../../shared/models/lab-analysis.model';
import { HttpParams } from '@angular/common/http';
import { OrderStatus } from '../../shared/models/order.model';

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

  public getAnalyses(
    admissionId: string,
  ): Observable<{ message: string; data: LabAnalysis[] }> {
    return this.requestService.get(`admission/${admissionId}/analysis`);
  }

  countByToday(): Observable<any> {
    const today = new Date();

    // Establece la hora a medianoche para evitar que la zona horaria afecte el resultado
    today.setHours(0, 0, 0, 0);

    // Formatea la fecha en formato YYYY-MM-DD
    const formattedDate = today.toLocaleDateString('en-CA'); // Formato adecuado: YYYY-MM-DD

    const params = new HttpParams().set('date', formattedDate); // Crea los parámetros correctamente
    return this.apiService.get(`admission/count-by-date`, { params });
  }

  public countLastMonths(): Observable<any> {
    return this.requestService.get(`admission/count-last-months`);
  }

  public countOrdersByStatus(
    admissionId: string,
    statuses: OrderStatus[],
  ): Observable<number> {
    const params = new HttpParams({
      fromObject: { 'status[]': statuses },
    });

    // Realizar la solicitud GET pasando los parámetros construidos
    return this.requestService
      .get<{ count: number }>(
        `admission/${admissionId}/count-orders-by-status`,
        { params }, // Pasar los parámetros de la consulta
      )
      .pipe(map((res: { count: number }) => res.count) );
  }
}
