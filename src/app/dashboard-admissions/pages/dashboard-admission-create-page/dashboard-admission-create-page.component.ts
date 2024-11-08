import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';
import { FormResponse } from '../../../shared/models/form-response.model';
import { Location } from '@angular/common';
import { AdmissionFormComponent } from '../../components/admission-form/admission-form.component';

@Component({
  selector: 'app-dashboard-admission-create-page',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    AdmissionFormComponent,
    MatIconModule,
    MatButtonModule,
    RouterModule,
  ],
  templateUrl: './dashboard-admission-create-page.component.html',
  styleUrl: './dashboard-admission-create-page.component.css',
})
export class DashboardAdmissionCreatePageComponent {
  constructor(private location: Location, private readonly router: Router) {}

  goBack() {
    this.location.back();
  }

  handleFormResponse(response: FormResponse) {
    if (response.status) {
      this.navigateToProfile(response.data?._id || '');
    }
  }

  private navigateToProfile(resourceId: string) {
    this.router.navigate(['dashboard', 'admissions', resourceId, 'detail']);
  }
}
