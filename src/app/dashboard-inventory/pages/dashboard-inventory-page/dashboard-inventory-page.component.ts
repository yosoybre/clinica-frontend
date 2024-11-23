import { Component } from '@angular/core';
import { InventoryListComponent } from '../../components/inventory-list/inventory-list.component';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-dashboard-inventory-page',
  standalone: true,
  imports:[CommonModule, MatCardModule, InventoryListComponent],
  templateUrl: './dashboard-inventory-page.component.html',
  styleUrl: './dashboard-inventory-page.component.css'
})
export class DashboardInventoryPageComponent {

}
