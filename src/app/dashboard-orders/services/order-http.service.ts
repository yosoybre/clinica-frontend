import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Product } from '../../shared/models/product.model';
import { Order } from '../../shared/models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderHttpService extends GenericCrudHttpService<Order> {
  private readonly mainPath = 'order';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}
