import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Sale } from '../../shared/models/sale.model';
import { Observable } from 'rxjs';
import { SaleCheckout } from '../../shared/models/sale-checkout.model';

@Injectable({
  providedIn: 'root',
})
export class SaleHttpService extends GenericCrudHttpService<Sale> {
  private readonly mainPath = 'sale';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }

  getSaleCheckout(admissionId: string): Observable<SaleCheckout> {
    return this.apiService.get(`sale/checkout/${admissionId}`);
  }

  downloadSaleReport(
    saleId: string,
    format: 'pdf' | 'excel',
  ): Observable<Blob> {
    return this.apiService.get(
      `sale/${saleId}/generate-report?format=${format}`,
      { responseType: 'blob' },
    );
  }
}
