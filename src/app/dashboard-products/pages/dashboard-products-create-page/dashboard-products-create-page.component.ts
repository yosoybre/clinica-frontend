import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Location } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Router, RouterModule } from '@angular/router';
import { ProductFormComponent } from '../../components/product-form/product-form.component';

@Component({
  selector: 'app-dashboard-products-create-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    ProductFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './dashboard-products-create-page.component.html',
  styleUrl: './dashboard-products-create-page.component.css',
})
export class DashboardProductsCreatePageComponent {
  constructor(
    private location: Location,
    private readonly router: Router,
  ) {}

  goBack() {
    this.location.back();
  }

  handleFormResponse(response: FormResponse) {
    if (response.status) {
      this.navigateToProfile(response.data?._id || '');
    }
  }

  private navigateToProfile(resourceId: string) {
    this.router.navigate(['dashboard', 'products', resourceId, 'detail']);
  }
}
