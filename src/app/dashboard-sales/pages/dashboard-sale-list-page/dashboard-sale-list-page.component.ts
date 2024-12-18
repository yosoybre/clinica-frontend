import { Component } from '@angular/core';
import { SalesListComponent } from '../../components/sales-list/sales-list.component';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-dashboard-sale-list-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, SalesListComponent],
  templateUrl: './dashboard-sale-list-page.component.html',
  styleUrl: './dashboard-sale-list-page.component.css'
})
export class DashboardSaleListPageComponent {

}
