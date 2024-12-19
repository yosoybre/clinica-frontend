import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';
import { FormResponse } from '../../../shared/models/form-response.model';
import { SaleFormComponent } from '../../components/sale-form/sale-form.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-dashboard-sale-create-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    SaleFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './dashboard-sale-create-page.component.html',
  styleUrl: './dashboard-sale-create-page.component.css',
})
export class DashboardSaleCreatePageComponent {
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
    
    this.router.navigate(['dashboard', 'sales', resourceId, 'detail']);
  }
}
