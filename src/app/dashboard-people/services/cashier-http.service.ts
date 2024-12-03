import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Cashier } from '../../shared/models/cashier.model';

@Injectable({
  providedIn: 'root',
})
export class CashierHttpService extends GenericCrudHttpService<Cashier> {
  private readonly mainPath = 'cashier';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}