import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Product } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductHttpService extends GenericCrudHttpService<Product> {
  private readonly mainPath = 'product';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}
