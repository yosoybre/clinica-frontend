import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Product } from '../../shared/models/product.model';
import { Order } from '../../shared/models/order.model';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class OrderHttpService extends GenericCrudHttpService<Order> {
  private readonly mainPath = 'order';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }

  getTotalOfAdmission(admissionId: string): Observable<{ total?: number }> {
    return this.apiService.get(`order/total/${admissionId}`);
  }

  count(): Observable<any> {
    return this.apiService.get(`order/status-count`);
  }
}
