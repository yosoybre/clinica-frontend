import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { AdmissionsListComponent } from '../../components/admissions-list/admissions-list.component';

@Component({
  selector: 'app-dashboard-admission-list-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, AdmissionsListComponent],
  templateUrl: './dashboard-admission-list-page.component.html',
  styleUrl: './dashboard-admission-list-page.component.css'
})
export class DashboardAdmissionListPageComponent {

}
