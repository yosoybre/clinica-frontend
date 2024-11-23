import { Component } from '@angular/core';
import { ProductsListComponent } from '../../components/products-list/products-list.component';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-dashboard-products-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, ProductsListComponent],
  templateUrl: './dashboard-products-page.component.html',
  styleUrl: './dashboard-products-page.component.css'
})
export class DashboardProductsPageComponent {

}
