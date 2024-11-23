import { Component } from '@angular/core';
import { OrdersFormComponent } from '../../components/orders-form/orders-form.component';
import { CommonModule, Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';
import { FormResponse } from '../../../shared/models/form-response.model';

@Component({
  selector: 'app-dashboard-orders-create-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    OrdersFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './dashboard-orders-create-page.component.html',
  styleUrl: './dashboard-orders-create-page.component.css',
})
export class DashboardOrdersCreatePageComponent {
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
    this.router.navigate(['dashboard', 'orders', resourceId, 'detail']);
  }
}
