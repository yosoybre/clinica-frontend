import { Injectable } from '@angular/core';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Inventory } from '../../shared/models/inventory.model';

@Injectable({
  providedIn: 'root'
})
export class InventoryHttpService extends GenericCrudHttpService<Inventory> {
  private readonly mainPath = 'inventory';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }
}
