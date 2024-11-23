import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { OrdersListComponent } from '../../components/orders-list/orders-list.component';

@Component({
  selector: 'app-dashboard-orders-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, OrdersListComponent],
  templateUrl: './dashboard-orders-page.component.html',
  styleUrl: './dashboard-orders-page.component.css'
})
export class DashboardOrdersPageComponent {

}
