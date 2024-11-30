import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { LabAnalysisListComponent } from '../../components/lab-analysis-list/lab-analysis-list.component';

@Component({
  selector: 'app-dashboard-room-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, LabAnalysisListComponent],
  templateUrl: './dashboard-lab-analysis-page.component.html',
  styleUrl: './dashboard-lab-analysis-page.component.css'
})
export class DashboardLabAnalysisPageComponent {

}
